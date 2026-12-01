import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DesktopDeviceFrame from './components/DesktopDeviceFrame'
import { SplashScreen } from './pages/SplashScreen'
import { WelcomeOnboarding } from './pages/WelcomeOnboarding'
import { HomeScreen } from './pages/HomeScreen'
import { AboutUs } from './pages/AboutUs'
import { OurServices } from './pages/OurServices'
import { ServiceDetails } from './pages/ServiceDetails'
import { OurWork } from './pages/OurWork'
import { ProjectDetails } from './pages/ProjectDetails'
import { ResidentialEstimate } from './pages/ResidentialEstimate'
import { CommercialEstimate } from './pages/CommercialEstimate'
import { ProjectPhotoUpload } from './pages/ProjectPhotoUpload'
import { EstimateSuccess } from './pages/EstimateSuccess'
import { ContactUs } from './pages/ContactUs'
import { FaqScreen } from './pages/FaqScreen'
import { SocialMedia } from './pages/SocialMedia'
import { BusinessInfo } from './pages/BusinessInfo'
import { SearchScreen } from './pages/SearchScreen'
import { NotificationsScreen } from './pages/NotificationsScreen'
import { SettingsScreen } from './pages/SettingsScreen'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsScreen } from './pages/TermsScreen'

export function App() {
  return (
    <DesktopDeviceFrame>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/welcome" element={<WelcomeOnboarding />} />
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/services/:slug" element={<ServiceDetails />} />
          <Route path="/work" element={<OurWork />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/estimate" element={<Navigate to="/estimate/residential" replace />} />
          <Route path="/estimate/residential" element={<ResidentialEstimate />} />
          <Route path="/estimate/commercial" element={<CommercialEstimate />} />
          <Route path="/estimate/photos" element={<ProjectPhotoUpload />} />
          <Route path="/estimate/success" element={<EstimateSuccess />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/faq" element={<FaqScreen />} />
          <Route path="/social" element={<SocialMedia />} />
          <Route path="/business-info" element={<BusinessInfo />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/notifications" element={<NotificationsScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DesktopDeviceFrame>
  )
}

export default App
