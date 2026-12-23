import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { ViewRoute } from '../types';

export type MegaMenuTab = 'THE PROJECT' | 'RAFFIA' | 'EXPLORE' | 'MARKETPLACE' | 'THE FESTIVAL' | 'GET INVOLVED';

interface MegaMenuProps {
  activeTab: MegaMenuTab | null;
  onClose: () => void;
  onNavigate: (route: ViewRoute) => void;
  onKeepOpen?: () => void;
}

interface MenuItem { label: string; caption: string; route: ViewRoute; }
interface MenuData { title: string; category: string; image: string; caption: string; items: MenuItem[]; }

const HERITAGE_IMAGE = 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Raffia_Basket_Making.jpg/1280px-Raffia_Basket_Making.jpg';
const CRAFT_IMAGE = 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Raffia_hand_bag.jpg/1000px-Raffia_hand_bag.jpg';

const MENUS: Record<MegaMenuTab, MenuData> = {
  'THE PROJECT': {
    title: 'The Raffia Legacy Project', category: 'CULTURE · CREATIVITY · ENTERPRISE · COMMUNITY',
    image: HERITAGE_IMAGE, caption: 'A platform connecting raffia heritage with contemporary creativity and economic opportunity.',
    items: [
      { label: 'About the Project', caption: 'The purpose and story behind the project.', route: { type: 'project', section: 'about' } },
      { label: 'Our Vision', caption: 'The future we are working to build.', route: { type: 'project', section: 'vision' } },
      { label: 'Our Programmes', caption: 'The three connected programmes shaping the legacy.', route: { type: 'project', section: 'programmes' } },
      { label: 'Why This Matters', caption: 'The cultural and economic value of raffia.', route: { type: 'project', section: 'impact' } },
      { label: 'Partnerships', caption: 'Work with us to grow the legacy.', route: { type: 'project', section: 'partners' } },
    ],
  },
  'RAFFIA': {
    title: 'Discover Raffia', category: 'THE MATERIAL · ITS HERITAGE · ITS POSSIBILITIES',
    image: HERITAGE_IMAGE, caption: 'Explore raffia through history, knowledge, culture, creativity and enterprise.',
    items: [
      { label: 'What is Raffia?', caption: 'Start with the material at the heart of the project.', route: { type: 'raffia', topicSlug: 'what-is-raffia' } },
      { label: 'History & Heritage', caption: 'Raffia as a carrier of identity and inherited knowledge.', route: { type: 'raffia', topicSlug: 'history-heritage' } },
      { label: 'Traditional Knowledge', caption: 'Techniques and practices passed between generations.', route: { type: 'raffia', topicSlug: 'traditional-knowledge' } },
      { label: 'Culture & Identity', caption: 'Cultural expression, design and contemporary making.', route: { type: 'raffia', topicSlug: 'raffia-culture' } },
      { label: 'Raffia & Enterprise', caption: 'Products, markets, skills and creative enterprise.', route: { type: 'raffia', topicSlug: 'raffia-enterprise' } },
      { label: 'Future of Raffia', caption: 'New applications, technologies and possibilities.', route: { type: 'raffia', topicSlug: 'future-of-raffia' } },
    ],
  },
  'EXPLORE': {
    title: 'Explore the Legacy', category: 'STORIES · PEOPLE · DOCUMENTATION',
    image: CRAFT_IMAGE, caption: 'Discover the people and stories shaping the Raffia Legacy Project.',
    items: [
      { label: 'News & Journal', caption: 'Project updates, raffia news, features and research.', route: { type: 'journal' } },
      { label: 'People & Makers', caption: 'Meet artisans, creatives and businesses.', route: { type: 'makers' } },
      { label: 'Raffia Knowledge Hub', caption: 'Explore raffia heritage, knowledge and applications.', route: { type: 'raffia' } },
    ],
  },
  'MARKETPLACE': {
    title: 'Raffia Marketplace', category: 'DISCOVER · SHOP · CONNECT',
    image: CRAFT_IMAGE, caption: 'Discover raffia products and connect with the people who make them.',
    items: [
      { label: 'Shop All Products', caption: 'Browse the marketplace collection.', route: { type: 'marketplace' } },
      { label: 'Meet the Makers', caption: 'Discover the artisans and brands behind the work.', route: { type: 'makers' } },
    ],
  },
  'THE FESTIVAL': {
    title: 'The Raffia Festival', category: 'CULTURE · CELEBRATION · COMMUNITY',
    image: HERITAGE_IMAGE, caption: 'The flagship celebration bringing raffia culture, creativity and enterprise together.',
    items: [
      { label: 'Festival Overview', caption: 'Discover the festival and its experiences.', route: { type: 'festival' } },
      { label: 'Tickets & Registration', caption: 'View available event registration options.', route: { type: 'festival' } },
      { label: 'Become a Vendor', caption: 'Register your interest as a maker or vendor.', route: { type: 'get_involved', section: 'maker' } },
    ],
  },
  'GET INVOLVED': {
    title: 'Be Part of the Legacy', category: 'PARTNERSHIP · PARTICIPATION · SUPPORT',
    image: CRAFT_IMAGE, caption: 'Bring your expertise, resources and creativity into the Raffia Legacy Project.',
    items: [
      { label: 'Become a Partner', caption: 'Build a meaningful institutional or strategic partnership.', route: { type: 'get_involved', section: 'partner' } },
      { label: 'Sponsor the Project', caption: 'Support the programmes and festival.', route: { type: 'get_involved', section: 'sponsor' } },
      { label: 'Become a Maker', caption: 'Join the network of raffia makers and creatives.', route: { type: 'get_involved', section: 'maker' } },
      { label: 'Volunteer', caption: 'Contribute your time and skills.', route: { type: 'get_involved', section: 'volunteer' } },
    ],
  },
};

export const MegaMenu: React.FC<MegaMenuProps> = ({ activeTab, onClose, onNavigate, onKeepOpen }) => {
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  useEffect(() => { setHoveredItem(null); }, [activeTab]);
  if (!activeTab) return null;
  const menu = MENUS[activeTab];
  const activeItem = hoveredItem && menu.items.includes(hoveredItem) ? hoveredItem : null;
  const navigate = (route: ViewRoute) => { onClose(); onNavigate(route); };

  return (
    <div className="mega-menu" onMouseEnter={onKeepOpen}>
      <div className="mega-menu-inner">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="mega-menu-heading mb-6 pb-4 border-b border-white/10">
              <span className="text-xs font-mono text-[#C8A978] uppercase tracking-widest block mb-1 font-semibold">{menu.category}</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{menu.title}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {menu.items.map((item) => (
                <button key={item.label} onMouseEnter={() => setHoveredItem(item)} onFocus={() => setHoveredItem(item)} onClick={() => navigate(item.route)} className="group flex items-center justify-between text-left py-3 px-3 border border-transparent hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer">
                  <span className="text-sm font-sans font-bold text-white/90 group-hover:text-[#C8A978] transition-colors">{item.label}</span>
                  <ArrowUpRight size={15} className="text-white/35 group-hover:text-[#C8A978] transition-all" />
                </button>
              ))}
            </div>
          </div>
          <div className="pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60 mt-6">
            <span>RAFFIA LEGACY PROJECT</span>
            <button onClick={() => navigate({ type: 'marketplace' })} className="text-[#C8A978] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"><span>VISIT MARKETPLACE</span><ArrowRight size={13} /></button>
          </div>
        </div>
        <div className="lg:col-span-5 relative hidden lg:block rounded-xs overflow-hidden border border-white/10 min-h-[340px] bg-[#11100E] dark-section">
          <AnimatePresence mode="wait">
            <motion.div key={activeItem?.label || menu.title} initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0">
              <img src={menu.image} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover brightness-[0.72]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/30 to-transparent" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 p-6 z-10">
            <span className="text-xs font-mono text-[#C8A978] tracking-widest uppercase block mb-2 font-semibold">RAFFIA LEGACY PROJECT</span>
            <h3 className="text-2xl font-bold text-white tracking-tight">{activeItem?.label || menu.title}</h3>
            <p className="text-sm text-white/80 mt-2 leading-relaxed">{activeItem?.caption || menu.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
