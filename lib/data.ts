import {
  MdConstruction,
  MdElectricalServices,
  MdOutlinePlumbing,
  MdArchitecture,
} from 'react-icons/md';
import { FaPaintRoller, FaBuilding, FaTools, FaHammer } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface Service {
  id: number;
  titleAr: string;
  titleEn: string;
  desc: string;
  icon: IconType;
}

export const services: Service[] = [
  {
    id: 1,
    titleAr: 'المقاولات العامة',
    titleEn: 'General Contracting',
    desc: 'تنفيذ وإدارة المشاريع السكنية والتجارية والإدارية بأعلى معايير الجودة والالتزام.',
    icon: MdConstruction,
  },
  {
    id: 2,
    titleAr: 'أعمال التشطيب',
    titleEn: 'Finishing Works',
    desc: 'تشطيبات داخلية وخارجية متكاملة تشمل الدهانات والأرضيات والواجهات.',
    icon: FaPaintRoller,
  },
  {
    id: 3,
    titleAr: 'الإنشاءات',
    titleEn: 'Construction',
    desc: 'تنفيذ الهياكل الخرسانية والبنية التحتية للمشاريع السكنية والتجارية.',
    icon: FaBuilding,
  },
  {
    id: 4,
    titleAr: 'الترميم والتطوير',
    titleEn: 'Renovation & Development',
    desc: 'إعادة تأهيل وتطوير المباني القديمة وتحسين كفاءتها التشغيلية والوظيفية.',
    icon: FaTools,
  },
  {
    id: 5,
    titleAr: 'الأعمال الكهربائية',
    titleEn: 'Electrical Works',
    desc: 'تصميم وتنفيذ الشبكات الكهربائية وأنظمة الإضاءة والتوزيع بأعلى درجات الأمان.',
    icon: MdElectricalServices,
  },
  {
    id: 6,
    titleAr: 'السباكة والصرف',
    titleEn: 'Plumbing & Drainage',
    desc: 'توريد وتركيب شبكات المياه والصرف الصحي باستخدام أنظمة حديثة ومواد عالية الجودة.',
    icon: MdOutlinePlumbing,
  },
  {
    id: 7,
    titleAr: 'الأعمال المعمارية',
    titleEn: 'Architectural Works',
    desc: 'تصميم وتنفيذ الأعمال المعمارية والديكورات الداخلية بما يحقق الجمال والكفاءة.',
    icon: MdArchitecture,
  },
  {
    id: 8,
    titleAr: 'الهدم والإزالة',
    titleEn: 'Demolition',
    desc: 'تنفيذ أعمال الهدم والإزالة بشكل آمن ومنظم مع إدارة المخلفات وفق المعايير المطلوبة.',
    icon: FaHammer,
  },
];

export interface Project {
  id: number;
  title: string;
  type: string;
  category: 'residential' | 'commercial' | 'finishing';
  image: string;
  location: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'مشروع سكني فاخر',
    type: 'عمارة سكنية',
    category: 'residential',
    image: '/images/project1.jpg',
    location: 'السخنة ',
  },
  {
    id: 2,
    title: 'مبنى إداري حديث',
    type: 'مشروع تجاري',
    category: 'commercial',
    image: '/images/project2.jpg',
    location: 'مدينة نصر',
  },
  {
    id: 3,
    title: 'تشطيب فيلا فاخرة',
    type: 'تشطيبات داخلية',
    category: 'finishing',
    image: '/images/project3.jpg',
    location: 'الشيخ زايد',
  },
  {
    id: 4,
    title: 'برج سكني متكامل',
    type: 'مشروع سكني',
    category: 'residential',
    image: '/images/project4.jpg',
    location: 'محور 26 يوليو',
  },
  {
    id: 5,
    title: 'مركز تجاري',
    type: 'مشروع تجاري',
    category: 'commercial',
    image: '/images/project5.jpg',
    location: '6 أكتوبر',
  },
  {
    id: 6,
    title: 'ترميم وتطوير فيلا',
    type: 'ترميم وتحديث',
    category: 'finishing',
    image: '/images/project6.jpg',
    location: 'القاهرة الجديدة',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: '+15', label: 'سنة خبرة' },
  { value: '+120', label: 'مشروع منجز' },
  { value: '+60', label: 'عميل سعيد' },
  { value: '100%', label: 'التزام بالجودة' },
];

export interface Testimonial {
  id: number;
  name: string;
  position: string;
  content: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'أحمد عبدالله',
    position: 'مالك مشروع سكني',
    content:
      'تعاملت مع شركة الصباغ في تنفيذ مشروع سكني، وكان مستوى الاحترافية والالتزام بالتفاصيل ممتازاً طوال فترة العمل.',
  },
  {
    id: 2,
    name: 'محمد السيد',
    position: 'مطور عقاري',
    content:
      'فريق متميز في التنفيذ والإدارة، ولديهم قدرة واضحة على تسليم المشاريع بجودة عالية وفي الوقت المطلوب.',
  },
  {
    id: 3,
    name: 'خالد إبراهيم',
    position: 'مهندس معماري',
    content:
      'شركة موثوقة وتمتلك خبرة قوية في مجال المقاولات والتشطيبات، والتعامل معهم كان احترافياً جداً.',
  },
];
