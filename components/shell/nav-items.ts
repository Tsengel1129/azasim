import {
  LayoutDashboard,
  GraduationCap,
  PlayCircle,
  Boxes,
  Calculator,
  Grid3x3,
  FileBarChart,
  Award,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/learning", label: "My Learning", icon: GraduationCap },
  { href: "/simulation", label: "My Simulation", icon: PlayCircle },
  { href: "/erp", label: "My ERP", icon: Boxes },
  { href: "/tax-lab", label: "My Tax Lab", icon: Calculator },
  { href: "/sheets", label: "Financial Workbook", icon: Grid3x3 },
  { href: "/reports", label: "My Reports", icon: FileBarChart },
  { href: "/certification", label: "My Certification", icon: Award },
  { href: "/career", label: "Career Score", icon: TrendingUp },
];
