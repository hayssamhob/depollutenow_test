import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Save, RefreshCw, Download, Upload, Check, X, Edit2, Globe, AlertCircle, Sparkles, Wand2, MousePointerClick } from 'lucide-react';
import { useOnPageEdit } from '@/contexts/OnPageEditContext';

interface Translation {
  key: string;
  en: string;
  fr: string;
  es: string;
  ar: string;
  namespace: string;
}

interface TranslationManagerProps {
  onClose?: () => void;
}

export function TranslationManager({ onClose }: TranslationManagerProps) {
  const { i18n } = useTranslation();
  const { isEditMode, setEditMode } = useOnPageEdit();
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [filteredTranslations, setFilteredTranslations] = useState<Translation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNamespace, setSelectedNamespace] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [namespaces, setNamespaces] = useState<string[]>([]);
  const [showMissingOnly, setShowMissingOnly] = useState(false);
  const [translationStats, setTranslationStats] = useState({ total: 0, missing: 0, complete: 0 });
  const [isTranslating, setIsTranslating] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  useEffect(() => {
    loadTranslations();
  }, []);

  useEffect(() => {
    filterTranslations();
    calculateStats();
  }, [searchTerm, selectedNamespace, translations, showMissingOnly]);

  const loadTranslations = async () => {
    try {
      const allTranslations: Translation[] = [];
      const availableNamespaces = new Set<string>();

      for (const lang of ['en', 'fr', 'es', 'ar']) {
        const response = await fetch(`/locales/${lang}/common.json`);
        if (response.ok) {
          const data = await response.json();
          availableNamespaces.add('common');
          flattenObject(data, 'common', allTranslations, lang);
        }
      }

      for (const lang of ['en', 'fr', 'es', 'ar']) {
        const heroResponse = await fetch(`/locales/${lang}/hero.json`);
        if (heroResponse.ok) {
          const heroData = await heroResponse.json();
          availableNamespaces.add('hero');
          flattenObject(heroData, 'hero', allTranslations, lang);
        }

        const treatyResponse = await fetch(`/locales/${lang}/treaty.json`);
        if (treatyResponse.ok) {
          const treatyData = await treatyResponse.json();
          availableNamespaces.add('treaty');
          flattenObject(treatyData, 'treaty', allTranslations, lang);
        }
      }

      const grouped = groupByKey(allTranslations);
      setTranslations(grouped);
      setNamespaces(['all', ...Array.from(availableNamespaces)]);
    } catch (error) {
      console.error('Error loading translations:', error);
    }
  };

  const flattenObject = (obj: any, namespace: string, result: Translation[], lang: string, prefix = '') => {
    for (const key in obj) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      if (typeof obj[key] === 'object' && !Array.isArray(obj[key]) && obj[key] !== null) {
        flattenObject(obj[key], namespace, result, lang, fullKey);
      } else {
        const existing = result.find(t => t.key === fullKey && t.namespace === namespace);
        if (existing) {
          existing[lang as keyof Translation] = obj[key];
        } else {
          result.push({
            key: fullKey,
            namespace,
            en: lang === 'en' ? obj[key] : '',
            fr: lang === 'fr' ? obj[key] : '',
            es: lang === 'es' ? obj[key] : '',
            ar: lang === 'ar' ? obj[key] : ''
          });
        }
      }
    }
  };

  const groupByKey = (translations: Translation[]): Translation[] => {
    const map = new Map<string, Translation>();
    translations.forEach(t => {
      const id = `${t.namespace}.${t.key}`;
      if (map.has(id)) {
        const existing = map.get(id)!;
        Object.assign(existing, t);
      } else {
        map.set(id, { ...t });
      }
    });
    return Array.from(map.values());
  };

  const filterTranslations = () => {
    let filtered = translations;

    if (selectedNamespace !== 'all') {
      filtered = filtered.filter(t => t.namespace === selectedNamespace);
    }

    if (searchTerm) {
      filtered = filtered.filter(t =>
        t.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.fr?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.es?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.ar?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (showMissingOnly) {
      filtered = filtered.filter(t => !t.en || !t.fr || !t.es || !t.ar);
    }

    setFilteredTranslations(filtered);
  };

  const calculateStats = () => {
    const total = translations.length * 4; // 4 languages
    let complete = 0;
    translations.forEach(t => {
      if (t.en) complete++;
      if (t.fr) complete++;
      if (t.es) complete++;
      if (t.ar) complete++;
    });
    const missing = total - complete;
    setTranslationStats({ total, missing, complete });
  };

  const isMissing = (value: string) => !value || value.trim() === '';

  const getMissingCount = (translation: Translation) => {
    let count = 0;
    if (isMissing(translation.en)) count++;
    if (isMissing(translation.fr)) count++;
    if (isMissing(translation.es)) count++;
    if (isMissing(translation.ar)) count++;
    return count;
  };

  const handleEdit = (translation: Translation, lang: string) => {
    setEditingKey(`${translation.namespace}.${translation.key}.${lang}`);
    setEditValue(translation[lang as keyof Translation] as string || '');
  };

  const handleSave = async (translation: Translation, lang: string) => {
    setSaveStatus('saving');
    
    const updated = translations.map(t => {
      if (t.key === translation.key && t.namespace === translation.namespace) {
        return { ...t, [lang]: editValue };
      }
      return t;
    });
    
    setTranslations(updated);
    
    try {
      await saveToBackend(translation.namespace, translation.key, lang, editValue);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      console.error('Error saving translation:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
    
    setEditingKey(null);
  };

  const saveToBackend = async (namespace: string, key: string, lang: string, value: string) => {
    const response = await fetch('/.netlify/functions/translations-update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ namespace, key, lang, value })
    });
    
    if (!response.ok) {
      throw new Error('Failed to save translation');
    }
  };

  const handleCancel = () => {
    setEditingKey(null);
    setEditValue('');
  };

  const handleSyncToSanity = async () => {
    setSaveStatus('saving');
    try {
      const response = await fetch('/.netlify/functions/sync-to-sanity', { method: 'POST' });
      if (response.ok) {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
      } else {
        throw new Error('Sync failed');
      }
    } catch (error) {
      console.error('Error syncing to Sanity:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleSyncFromSanity = async () => {
    setSaveStatus('saving');
    try {
      const response = await fetch('/.netlify/functions/sync-from-sanity', { method: 'POST' });
      if (response.ok) {
        await loadTranslations();
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
      } else {
        throw new Error('Sync failed');
      }
    } catch (error) {
      console.error('Error syncing from Sanity:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const exportTranslations = () => {
    const dataStr = JSON.stringify(translations, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `translations-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleAutoTranslate = async () => {
    setIsTranslating(true);
    setSaveStatus('saving');
    
    try {
      const missingTranslations: Array<{
        namespace: string;
        key: string;
        lang: string;
        sourceText: string;
      }> = [];

      // Collect all missing translations
      translations.forEach(t => {
        const sourceText = t.en || t.fr || t.es || t.ar || '';
        if (!sourceText) return;

        if (isMissing(t.fr)) missingTranslations.push({ namespace: t.namespace, key: t.key, lang: 'fr', sourceText });
        if (isMissing(t.es)) missingTranslations.push({ namespace: t.namespace, key: t.key, lang: 'es', sourceText });
        if (isMissing(t.ar)) missingTranslations.push({ namespace: t.namespace, key: t.key, lang: 'ar', sourceText });
      });

      if (missingTranslations.length === 0) {
        alert('All translations are complete!');
        setIsTranslating(false);
        setSaveStatus('idle');
        return;
      }

      // Batch translate (process in chunks of 10)
      const chunkSize = 10;
      for (let i = 0; i < missingTranslations.length; i += chunkSize) {
        const chunk = missingTranslations.slice(i, i + chunkSize);
        
        const response = await fetch('/.netlify/functions/auto-translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ translations: chunk })
        });

        if (!response.ok) {
          throw new Error('Translation failed');
        }

        const result = await response.json();
        
        // Update local state with translated content
        setTranslations(prev => {
          const updated = [...prev];
          result.translated.forEach((trans: any) => {
            const index = updated.findIndex(t => t.namespace === trans.namespace && t.key === trans.key);
            if (index !== -1) {
              updated[index] = { ...updated[index], [trans.lang]: trans.translation };
            }
          });
          return updated;
        });
      }

      // Sync to Sanity
      await handleSyncToSanity();
      
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      console.error('Error auto-translating:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="h-8 w-8 text-blue-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Translation Manager</h2>
              <p className="text-sm text-gray-500">Manage translations across all languages</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Translation Stats */}
        <div className="px-6 pt-6 pb-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  Complete: {translationStats.complete}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  Missing: {translationStats.missing}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  Total: {translationStats.total}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">
                Progress: {translationStats.total > 0 
                  ? Math.round((translationStats.complete / translationStats.total) * 100) 
                  : 0}%
              </span>
              <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                  style={{ width: `${translationStats.total > 0 ? (translationStats.complete / translationStats.total) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-b border-gray-200 space-y-4">
          <div className="flex gap-4 flex-wrap">
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search translations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <select
              value={selectedNamespace}
              onChange={(e) => setSelectedNamespace(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {namespaces.map(ns => (
                <option key={ns} value={ns}>
                  {ns === 'all' ? 'All Namespaces' : ns}
                </option>
              ))}
            </select>

            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={handleSyncFromSanity}
              disabled={saveStatus === 'saving'}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
            >
              <Download className="h-4 w-4" />
              Sync from Sanity
            </button>
            <button
              onClick={handleSyncToSanity}
              disabled={saveStatus === 'saving'}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              <Upload className="h-4 w-4" />
              Sync to Sanity
            </button>
            <button
              onClick={exportTranslations}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              Export JSON
            </button>
            <button
              onClick={handleAutoTranslate}
              disabled={isTranslating || saveStatus === 'saving' || translationStats.missing === 0}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-400 transition-colors"
            >
              {isTranslating ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Translating...
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  AI Auto-Translate ({translationStats.missing})
                </>
              )}
            </button>
            <label className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={showMissingOnly}
                onChange={(e) => setShowMissingOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              />
              <AlertCircle className="h-4 w-4 text-orange-500" />
              <span className="text-sm font-medium">Show Missing Only</span>
            </label>
            <button
              onClick={() => {
                setEditMode(!isEditMode);
                if (!isEditMode) {
                  onClose?.();
                }
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isEditMode
                  ? 'bg-orange-600 text-white hover:bg-orange-700'
                  : 'bg-white border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <MousePointerClick className="h-4 w-4" />
              <span className="text-sm font-medium">
                {isEditMode ? 'Disable' : 'Enable'} On-Page Editing
              </span>
            </button>
            {saveStatus === 'saved' && (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                <Check className="h-4 w-4" />
                Saved!
              </div>
            )}
            {saveStatus === 'error' && (
              <div className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg">
                <X className="h-4 w-4" />
                Error saving
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="bg-white rounded-lg border border-gray-200">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Namespace
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Key
                  </th>
                  {languages.map(lang => (
                    <th key={lang.code} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {lang.flag} {lang.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTranslations.map((translation, index) => (
                  <tr key={`${translation.namespace}.${translation.key}`} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                        {translation.namespace}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-mono text-gray-900">
                      {translation.key}
                    </td>
                    {languages.map(lang => {
                      const isEditing = editingKey === `${translation.namespace}.${translation.key}.${lang.code}`;
                      const value = translation[lang.code as keyof Translation] as string;

                      const missing = isMissing(value);
                      return (
                        <td key={lang.code} className={`px-4 py-3 text-sm ${missing ? 'bg-red-50' : ''}`}>
                          {isEditing ? (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="flex-1 px-2 py-1 border border-blue-300 rounded focus:ring-2 focus:ring-blue-500"
                                autoFocus
                                dir={lang.code === 'ar' ? 'rtl' : 'ltr'}
                              />
                              <button
                                onClick={() => handleSave(translation, lang.code)}
                                className="p-1 text-green-600 hover:bg-green-50 rounded"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                onClick={handleCancel}
                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 group">
                              {missing && <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />}
                              <span className={`flex-1 ${missing ? 'text-red-600 font-medium' : ''}`} dir={lang.code === 'ar' ? 'rtl' : 'ltr'}>
                                {value || 'Not translated'}
                              </span>
                              <button
                                onClick={() => handleEdit(translation, lang.code)}
                                className="opacity-0 group-hover:opacity-100 p-1 text-blue-600 hover:bg-blue-50 rounded transition-opacity"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredTranslations.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No translations found. Try adjusting your search or filters.
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50 text-sm text-gray-600 text-center">
          Showing {filteredTranslations.length} of {translations.length} translations
        </div>
      </div>
    </div>
  );
}
