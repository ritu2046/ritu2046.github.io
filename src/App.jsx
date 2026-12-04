import SiteLayout from './components/layout/SiteLayout.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import CaseStudyPage from './pages/CaseStudyPage.jsx'
import { projectRoutes } from './data/projectRoutes.js'

export default function App({ caseId }) {
  const project = projectRoutes.find(
    (item) => item.id === caseId,
  )

  if (caseId && !project) {
    throw new Error('Unknown case study entry.')
  }

  return (
    <SiteLayout
      header={<Header isCaseStudy={Boolean(project)} />}
      footer={<Footer />}
    >
      {project ? (
        <CaseStudyPage project={project} />
      ) : (
        <HomePage />
      )}
    </SiteLayout>
  )
}
