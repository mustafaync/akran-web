'use client'

import { useLanguage } from '@/lib/language-context'

export function Trust() {
  const { t } = useLanguage()
  const audiences = t('trust.audiences')

  return (
    <section id="security" className="py-20 px-4 sm:px-6 lg:px-8 bg-akran-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t('trust.title')}
          </h2>
          <p className="text-xl text-gray-600">
            {t('trust.subtitle')}
          </p>
        </div>

        {/* Security Info */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* KVKK / GDPR */}
          <div className="bg-white rounded-2xl p-8 border border-akran-100 hover:border-akran-300 transition">
            <div className="text-akran-600 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t('trust.compliance')}
            </h3>
            <p className="text-gray-600">
              {t('trust.complianceText')}
            </p>
          </div>

          {/* SSL & Security */}
          <div className="bg-white rounded-2xl p-8 border border-akran-100 hover:border-akran-300 transition">
            <div className="text-akran-600 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t('trust.security')}
            </h3>
            <p className="text-gray-600">
              {t('trust.securityText')}
            </p>
          </div>
        </div>

        {/* Hedef kullanıcılar */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            {t('trust.audienceTitle')}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {audiences.map((audience: any, index: number) => (
              <div key={index} className="bg-white rounded-2xl p-8 border border-akran-100">
                <p className="text-gray-900 font-semibold mb-3">
                  {audience.title}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {audience.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
