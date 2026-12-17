import { Home, Clock, CheckCircle, Archive, Search, Settings, LogOut, Users, Activity } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { useAuth } from '@/contexts/AuthContext';
import logoSinea from '@/assets/sinea-logo-tipo-gradiente.png';

export function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const { hasPermission, logout } = useAuth();
  const collapsed = !isMobile && state === 'collapsed';
  const closeMobileMenu = () => { if (isMobile) setOpenMobile(false); };

  const navigationItems = [
    { title: 'Painel', url: '/dashboard', icon: Home },
    { title: 'Pendentes', url: '/dashboard/pendentes', icon: Clock },
    { title: 'Respondidas', url: '/dashboard/respondidas', icon: CheckCircle },
    { title: 'Arquivadas', url: '/dashboard/arquivadas', icon: Archive },
    { title: 'Pesquisa', url: '/dashboard/pesquisa', icon: Search },
  ];

  const adminItems = hasPermission('usuarios.ver') ? [
    { title: 'Gestão de Usuários', url: '/dashboard/usuarios', icon: Users },
  ] : [];

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'bg-sidebar-accent text-sidebar-primary font-semibold'
      : 'hover:bg-sidebar-accent/50 text-sidebar-foreground';

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className={`border-b border-sidebar-border py-6 ${collapsed ? 'px-3' : 'px-5'}`}>
        {!collapsed && (
          <div className="flex flex-col gap-1">
            <img src={logoSinea} alt="SINEA" className="h-7 w-auto max-w-[120px] object-contain object-left" width={860} height={208} />
            <p className="mt-2 text-[11px] text-sidebar-foreground/60">Segurança do paciente</p>
          </div>
        )}
        {collapsed && <Activity className="h-5 w-5 text-sidebar-primary" aria-label="SINEA" />}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.filter(item => hasPermission(item.url === '/dashboard' ? 'painel.ver' : item.url === '/dashboard/pesquisa' ? 'pesquisa.ver' : 'notificacoes.ver')).map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-11" tooltip={item.title}>
                    <NavLink to={item.url} end className={getNavClass} aria-label={item.title} onClick={closeMobileMenu}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {adminItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Administração</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className="h-11" tooltip={item.title}>
                      <NavLink to={item.url} className={getNavClass} aria-label={item.title} onClick={closeMobileMenu}>
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Sistema</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild className="h-11" tooltip="Configurações">
                  <NavLink to="/dashboard/configuracoes" className={getNavClass} aria-label="Configurações" onClick={closeMobileMenu}>
                    <Settings className="h-4 w-4" />
                    {!collapsed && <span>Configurações</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Sair" onClick={logout} className="hover:bg-destructive/10 hover:text-destructive">
              <LogOut className="h-4 w-4" />
              {!collapsed && <span>Sair</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
