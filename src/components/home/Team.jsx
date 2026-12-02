import { team } from '../../data/homeContent.js'
import { teamPhotos } from '../../assets/images/index.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Team() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={team.eyebrow} title={team.title} titleHighlight={team.titleHighlight} />

        <div className="team__grid">
          {team.members.map((member, index) => (
            <Reveal key={`${member.name}-${index}`} delay={index * 0.08} className="team-card">
              <img src={teamPhotos[index]} alt={member.role} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
