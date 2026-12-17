import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/guards/ProtectedRoute";
import { PermissionGate } from "@/components/guards/PermissionGate";
import ChangePassword from "./features/auth/ChangePassword";
import AccessDenied from "./features/auth/AccessDenied";
import { DashboardLayout } from "@/components/DashboardLayout";

import Home from "./pages/Home";
import Login from "./features/auth/Login";
import TecnovigilanciaForm from "./pages/TecnovigilanciaForm";
import FarmacovigilanciaForm from "./pages/FarmacovigilanciaForm";
import HemovigilanciaForm from "./pages/HemovigilanciaForm";
import SaneantesForm from "./pages/SaneantesForm";
import QuedasForm from "./pages/QuedasForm";
import IdentificacaoForm from "./pages/IdentificacaoForm";
import LesaoPeleForm from "./pages/LesaoPeleForm";
import CirurgiaSeguraForm from "./pages/CirurgiaSeguraForm";
import Dashboard from "./pages/Dashboard";
import Pendentes from "./pages/Pendentes";
import Respondidas from "./pages/Respondidas";
import Arquivadas from "./pages/Arquivadas";
import Pesquisa from "./pages/Pesquisa";
import Configuracoes from "./pages/Configuracoes";
import Usuarios from "./features/usuarios/Usuarios";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/trocar-senha" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
            <Route path="/acesso-negado" element={<ProtectedRoute><AccessDenied /></ProtectedRoute>} />
            <Route path="/tecnovigilancia/form" element={<TecnovigilanciaForm />} />
            <Route path="/farmacovigilancia/form" element={<FarmacovigilanciaForm />} />
            <Route path="/hemovigilancia/form" element={<HemovigilanciaForm />} />
            <Route path="/saneantes/form" element={<SaneantesForm />} />
            <Route path="/quedas/form" element={<QuedasForm />} />
            <Route path="/identificacao/form" element={<IdentificacaoForm />} />
            <Route path="/lesao-pele/form" element={<LesaoPeleForm />} />
            <Route path="/cirurgia-segura/form" element={<CirurgiaSeguraForm />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute><PermissionGate permission="painel.ver" route>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            <Route path="/dashboard/pendentes" element={
              <ProtectedRoute><PermissionGate permission="notificacoes.ver" route>
                <DashboardLayout>
                  <Pendentes />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            <Route path="/dashboard/respondidas" element={
              <ProtectedRoute><PermissionGate permission="notificacoes.ver" route>
                <DashboardLayout>
                  <Respondidas />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            <Route path="/dashboard/arquivadas" element={
              <ProtectedRoute><PermissionGate permission="notificacoes.ver" route>
                <DashboardLayout>
                  <Arquivadas />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            <Route path="/dashboard/pesquisa" element={
              <ProtectedRoute><PermissionGate permission="pesquisa.ver" route>
                <DashboardLayout>
                  <Pesquisa />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            <Route path="/dashboard/configuracoes" element={
              <ProtectedRoute><PermissionGate permission="configuracoes.ver" route>
                <DashboardLayout>
                  <Configuracoes />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            <Route path="/dashboard/usuarios" element={
              <ProtectedRoute><PermissionGate permission="usuarios.ver" route>
                <DashboardLayout>
                  <Usuarios />
                </DashboardLayout>
              </PermissionGate></ProtectedRoute>
            } />
            
            {/* Catch all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
