import { useTranslation } from 'react-i18next';
import mapImg from '../../../assets/img/common/find-us/map.jpg'

const FindUs = () => {
  const { t } = useTranslation('common');
  return (
    <>
    <div className="flex flex-col justify-center mx-auto text-center max-w-5xl mt-25">
      <h2 className="tittle mb-6">{t('findUs.title')}</h2>
      <p className=" description  mb-12">{t('findUs.description')}</p>
      <div className="w-full rounded-lg overflow-hidden shadow-lg">
        <iframe
         title="Ubicación Santa Lucía Plaza"
         src="https://www.google.com/maps?q=Centro%20Comercial%20Santa%20Luc%C3%ADa%20Plaza%20Neiva&hl=es&z=17&output=embed"
         width="100%"
         height="450"
         allowFullScreen=""
         loading="lazy"
         referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
    </>
  )
}

export default FindUs