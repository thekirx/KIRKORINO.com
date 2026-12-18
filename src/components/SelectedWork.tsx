import { featuredProjects, primaryFeatureCount as primaryCount } from '../content/projects'
import { ProjectFeature } from './ProjectFeature'
import { ProjectIndex } from './ProjectIndex'
import { SplitHeading } from './SplitHeading'

export function SelectedWork() {
  return (
    <section className="selected-work" id="work" aria-labelledby="selected-work-title">
      <div className="work-index">
        <div className="index-title">
          <SplitHeading id="selected-work-title">Selected work</SplitHeading>
          <span aria-label={`${featuredProjects.length} featured projects`}>{String(featuredProjects.length).padStart(2, '0')}</span>
        </div>
        <ProjectIndex />
      </div>
      <div className="primary-stories">
        {featuredProjects.slice(0, primaryCount).map((project, index) => <ProjectFeature key={project.slug} project={project} index={index} />)}
      </div>
      <div className="project-continuation">
        {featuredProjects.slice(primaryCount).map((project, index) => <ProjectFeature key={project.slug} project={project} index={index + primaryCount} />)}
      </div>
    </section>
  )
}
