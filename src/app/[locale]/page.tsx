'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '../../i18n/routing';

export default function HomePage() {
    const t = useTranslations('Home');
    const locale = useLocale();

    const targetLocale = locale === 'en' ? 'pl' : 'en';

    return (
        <main className="p-10 space-y-6">
            <h1>{t('title')}</h1>

            <p>{t('description')}</p>
            <Link href="/" locale={targetLocale} className="border px-4 py-2 rounded">
                {t('switchLanguage')}
            </Link>
        </main>
    );
}