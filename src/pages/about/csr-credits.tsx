import { CSRPriceWidget } from '@/components/widgets/csr-price-widget';

export function CSRCreditsPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-center">
            Comprendre le CSR Original
          </h1>
          <p className="mt-4 text-xl text-center text-blue-100">
            Le crédit plastique qui devient une classe d'actif
          </p>
        </div>
      </div>

      {/* Price Widget Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white shadow-xl rounded-lg p-6">
          <CSRPriceWidget />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {/* Market Influences */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Influences sur le Marché
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-green-700">Pressions à la hausse</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-green-100 text-green-700">1</div>
                    <p className="ml-3 text-lg">Les entreprises achètent pour leur neutralité plastique</p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-green-100 text-green-700">2</div>
                    <p className="ml-3 text-lg">AMPLIVO achète pour payer le réseau (30% des commissions en CSR)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-green-100 text-green-700">3</div>
                    <p className="ml-3 text-lg">CORSAIR vend de l'huile de pyrolyse* (10% des ventes pour le programme de rachat)</p>
                  </li>
                </ul>
                <p className="text-sm text-gray-500">*seulement pour le CSR originel</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-red-700 mb-6">Pressions à la baisse</h3>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-red-100 text-red-700">1</div>
                  <p className="ml-3 text-lg">Détenteurs de CSR vendent</p>
                </div>
              </div>
            </div>
          </section>

          {/* Future Value */}
          <section className="bg-gray-50 -mx-4 px-4 py-12 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Le Futur du CSR Originel
              </h2>
              <div className="prose prose-lg">
                <p>
                  Une fois trop cher pour les entreprises, le CSR originel devient une classe d'actif 
                  à part entière. Sa valeur est principalement définie par le programme de rachat, 
                  corrélé à la croissance industrielle du groupe CORSAIR.
                </p>
                <div className="bg-white rounded-lg p-6 shadow-sm my-8">
                  <h3 className="text-xl font-semibold mb-4">Pas de limite pour le prix du CSR</h3>
                  <p className="text-lg text-gray-600">
                    0,50 euros... 1 euro... 10 euros... 100 euros...
                    <br />
                    Une question de temps seulement
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Program Details */}
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Programme de Rachat CORSAIR
            </h2>
            <div className="bg-blue-50 rounded-lg p-8">
              <div className="space-y-6">
                <p className="text-lg">
                  10% du revenu des ventes de l'huile de pyrolyse dédiées au rachat des CSR sur le marché
                </p>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="text-xl font-semibold text-blue-900">Projection Fin 2025:</h4>
                  <p className="text-lg text-blue-800">
                    Entre 250 000 à 500 000 USD chaque mois
                  </p>
                </div>
                <p className="text-lg font-medium">
                  Cela garantit une pression à l'achat en constante augmentation pour les décennies à venir
                </p>
              </div>
            </div>
          </section>

          {/* Important Dates */}
          <section>
            <div className="bg-red-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-red-900 mb-4">
                Date Importante
              </h2>
              <p className="text-xl">
                Le CSR Originel se termine fin décembre 2024
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
