const fs = require('fs');
const path = require('path');
const glob = require('glob');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

function extractTextFromJSX(node) {
  let text = '';
  if (t.isJSXText(node)) {
    text = node.value.trim();
  } else if (t.isJSXExpressionContainer(node) && t.isStringLiteral(node.expression)) {
    text = node.expression.value.trim();
  }
  return text;
}

function shouldSkipText(text) {
  // Skip if text is empty or too short
  if (!text || text.length < 3) return true;
  
  // Skip if it's a file path
  if (text.includes('/') || text.includes('\\')) return true;
  
  // Skip if it's a component import path
  if (text.startsWith('@/') || text.startsWith('./') || text.startsWith('../')) return true;
  
  // Skip if it's all lowercase with no spaces (likely a CSS class or technical key)
  if (text === text.toLowerCase() && !text.includes(' ')) return true;
  
  // Skip if it contains special characters suggesting it's code
  if (text.includes('::') || text.includes('->') || text.includes('=>')) return true;
  
  // Skip if it's just numbers or symbols
  if (/^[\d\s\-_]+$/.test(text)) return true;
  
  // Skip if it looks like a CSS selector or technical identifier
  if (/^[a-z]+[A-Z]/.test(text)) return true; // camelCase
  
  return false;
}

function generateKeyFromText(text, componentName, index) {
  const sanitized = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 30);
  return `${componentName}.${sanitized}_${index}`;
}

function processComponent(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  let ast;
  
  try {
    ast = parser.parse(code, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript', 'decorators-legacy']
    });
  } catch (error) {
    console.error(`Parse error in ${filePath}:`, error.message);
    return [];
  }

  const changes = [];
  let hasI18nImport = false;
  let componentName = 'component';

  traverse(ast, {
    ImportDeclaration(path) {
      if (path.node.source.value === 'react-i18next') {
        hasI18nImport = true;
        const hasUseTranslation = path.node.specifiers.some(
          specifier => t.isImportSpecifier(specifier) && 
          t.isIdentifier(specifier.imported, { name: 'useTranslation' })
        );
        if (!hasUseTranslation) {
          path.node.specifiers.push(t.importSpecifier(
            t.identifier('useTranslation'),
            t.identifier('useTranslation')
          ));
        }
      }
    },
    ExportDefaultDeclaration(path) {
      if (t.isFunctionDeclaration(path.node.declaration) && path.node.declaration.id) {
        componentName = path.node.declaration.id.name.toLowerCase();
      }
    },
    FunctionDeclaration(path) {
      if (path.node.id && /^[A-Z]/.test(path.node.id.name)) {
        componentName = path.node.id.name.toLowerCase();
      }
    }
  });

  if (!hasI18nImport) {
    const importNode = t.importDeclaration(
      [t.importSpecifier(t.identifier('useTranslation'), t.identifier('useTranslation'))],
      t.stringLiteral('react-i18next')
    );
    ast.program.body.unshift(importNode);
  }

  let textNodeIndex = 0;
  traverse(ast, {
    JSXText(path) {
      const text = path.node.value.trim();
      if (text && text.length > 1 && !/^[{}<>]+$/.test(text) && !shouldSkipText(text)) {
        const key = generateKeyFromText(text, componentName, textNodeIndex++);
        
        const tCall = t.jSXExpressionContainer(
          t.callExpression(
            t.identifier('t'),
            [
              t.stringLiteral(key),
              t.objectExpression([
                t.objectProperty(
                  t.identifier('defaultValue'),
                  t.stringLiteral(text)
                )
              ])
            ]
          )
        );

        path.replaceWith(tCall);
        changes.push({ key, defaultValue: text, file: filePath });
      }
    }
  });

  if (changes.length > 0) {
    let hasUseTranslationHook = false;
    
    traverse(ast, {
      VariableDeclarator(path) {
        if (
          t.isObjectPattern(path.node.id) &&
          t.isCallExpression(path.node.init) &&
          t.isIdentifier(path.node.init.callee, { name: 'useTranslation' })
        ) {
          hasUseTranslationHook = true;
        }
      }
    });

    if (!hasUseTranslationHook) {
      traverse(ast, {
        FunctionDeclaration(path) {
          if (path.node.id && /^[A-Z]/.test(path.node.id.name)) {
            const useTranslationHook = t.variableDeclaration('const', [
              t.variableDeclarator(
                t.objectPattern([
                  t.objectProperty(
                    t.identifier('t'),
                    t.identifier('t'),
                    false,
                    true
                  )
                ]),
                t.callExpression(t.identifier('useTranslation'), [t.stringLiteral('common')])
              )
            ]);

            if (t.isBlockStatement(path.node.body)) {
              path.node.body.body.unshift(useTranslationHook);
            }
          }
        }
      });
    }

    const output = generate(ast, { retainLines: true, comments: true }, code);
    fs.writeFileSync(filePath, output.code);
  }

  return changes;
}

module.exports = { processComponent };
