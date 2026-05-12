'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from '../../i18n/routing';
import '../globals.css';

export default function HomeClient() {
    const header = useTranslations('Home');
    const languageRadio = useTranslations('language');
    const locale = useLocale();

    const router = useRouter();
    const pathname = usePathname();

    const handleLanguageChange = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale });
    };

    return (
        <main className="p-10 space-y-6 flex flex-col items-center justify-center bg-white w-1/2 h-1/2 rounded-lg shadow-md">
            <div className={"flex flex-col items-center justify-center "}>
                <h1 className={'flex content-center'}>{header('title')}</h1>
                <p>{header('description')}</p>
                <label className="block pt-2">
                    {languageRadio('description')}:
                </label>
            </div>

            <div className="space-y-2 flex flex-col items-center justify-center w-1/2">
                <label className="block cursor-pointer w-25 flex items-center justify-center  bg-gray-200 rounded-lg">
                    <input
                        type="radio"
                        name="language"
                        value="en"
                        checked={locale === 'en'}
                        onChange={() => handleLanguageChange('en')}
                        className="mr-2 opacity-0"
                    />
                    {languageRadio('english')}
                </label>

                <label className="block cursor-pointer w-25 flex items-center justify-center  bg-gray-200 rounded-lg">
                    <input
                        type="radio"
                        name="language"
                        value="pl"
                        checked={locale === 'pl'}
                        onChange={() => handleLanguageChange('pl')}
                        className="mr-2"
                    />
                    {languageRadio('polish')}
                </label>

                <label className="block cursor-pointer w-25 flex items-center justify-center bg-gray-200 rounded-lg">
                    <input
                        type="radio"
                        name="language"
                        value="de"
                        checked={locale === 'de'}
                        onChange={() => handleLanguageChange('de')}
                        className="mr-2"
                    />
                    {languageRadio('german')}
                </label>
            </div>
        </main>
    );
}