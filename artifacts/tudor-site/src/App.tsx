import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ScrollToTop } from '@/components/ScrollToTop';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();

import Splash from '@/pages/Splash';
import Coaches from '@/pages/Coaches';
import Admissions from '@/pages/Admissions';
import AdmissionsWhoWeAre from '@/pages/AdmissionsWhoWeAre';
import AdmissionsWorkshops from '@/pages/AdmissionsWorkshops';
import AdmissionsCommunications from '@/pages/AdmissionsCommunications';
import { CampusVisitAudits, CommunicationAudits } from '@/pages/AdmissionsAudits';
import TotalRecruitingSolution from '@/pages/TotalRecruitingSolution';
import OnSiteCampusWorkshops from '@/pages/OnSiteCampusWorkshops';
import Articles from '@/pages/Articles';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import CaseStudies from '@/pages/CaseStudies';
import Scorecard from '@/pages/Scorecard';
import Shop from '@/pages/Shop';
import TudorUniversity from '@/pages/TudorUniversity';
import PodcastPage from '@/pages/PodcastPage';
import RecruitingWebsitesPage from '@/pages/RecruitingWebsitesPage';
import Media from '@/pages/Media';

function Router() {
  return (
    <Switch>
      <Route path="/" component={Splash} />
      <Route path="/coaches" component={Coaches} />
      <Route path="/admissions" component={Admissions} />
      <Route path="/admissions/who-we-are" component={AdmissionsWhoWeAre} />
      <Route path="/admissions/workshops" component={AdmissionsWorkshops} />
      <Route path="/admissions/enrollment-communications" component={AdmissionsCommunications} />
      <Route path="/admissions/communication-audits" component={CommunicationAudits} />
      <Route path="/admissions/campus-visit-audits" component={CampusVisitAudits} />
      <Route path="/total-recruiting-solution" component={TotalRecruitingSolution} />
      <Route path="/on-site-campus-workshops" component={OnSiteCampusWorkshops} />
      <Route path="/articles" component={Articles} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/case-studies" component={CaseStudies} />
      <Route path="/scorecard" component={Scorecard} />
      <Route path="/shop" component={Shop} />
      <Route path="/tudor-university" component={TudorUniversity} />
      <Route path="/podcast" component={PodcastPage} />
      <Route path="/recruiting-websites" component={RecruitingWebsitesPage} />
      <Route path="/media" component={Media} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <ScrollToTop />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
