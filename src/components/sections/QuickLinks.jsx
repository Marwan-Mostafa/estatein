import { useTranslation } from 'react-i18next';
import TileBand from './TileBand.jsx';

const LINKS = [
  { id: 'home', icon: 'storefront', path: '/properties' },
  { id: 'value', icon: 'banknotes', path: '/services#property-value' },
  { id: 'management', icon: 'buildings', path: '/services#property-management' },
  { id: 'investments', icon: 'sun', path: '/services#investments' },
];

/** Links to what Estatein offers, below the hero of Home and Services. */
export default function QuickLinks(props) {
  const { t } = useTranslation();
  const tiles = LINKS.map((link) => ({ ...link, text: t(`quickLinks.${link.id}`) }));

  return <TileBand label={t('pages.home.sections.features')} tiles={tiles} {...props} />;
}
