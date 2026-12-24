import { useEffect, useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { api } from '../lib/api'
import { XIcon, FacebookIcon } from './BrandIcons'
import SectionHeading from './SectionHeading'

function Team() {
  const [members, setMembers] = useState([])

  // Load the team from Laravel once
  useEffect(() => {
    api('/team-members')
      .then((data) => setMembers(data))
      .catch(() => setMembers([]))
  }, [])

  return (
    <section id="team" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading label="The people behind the club" title="Meet the Team" />

        {members.length === 0 && <p className="text-center text-slate-500">Our team will appear here soon.</p>}

        <div className="flex flex-wrap justify-center gap-8">
          {members.map((member) => (
            <div key={member.id} className="w-full max-w-xs rounded-3xl border border-slate-200 p-8 text-center transition hover:shadow-xl">
              <img
                src={member.image || '/brand/logo-mark.svg'}
                alt={member.name}
                className="mx-auto h-32 w-32 rounded-full object-cover ring-4 ring-gold-400 ring-offset-4"
              />
              <h3 className="mt-6 font-serif text-2xl font-bold text-navy-950">{member.name}</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-gold-500">{member.title}</p>
              {member.professionalism && <p className="mt-3 text-slate-600">{member.professionalism}</p>}

              {/* Only show the social links the member actually has */}
              <div className="mt-5 flex justify-center gap-3 text-navy-800">
                {member.email && (
                  <a href={`mailto:${member.email}`} aria-label="Email" className="rounded-full bg-slate-100 p-2 hover:bg-gold-400">
                    <Mail size={18} />
                  </a>
                )}
                {member.whatsapp && (
                  <a href={member.whatsapp} aria-label="WhatsApp" className="rounded-full bg-slate-100 p-2 hover:bg-gold-400">
                    <MessageCircle size={18} />
                  </a>
                )}
                {member.x && (
                  <a href={member.x} aria-label="X" className="rounded-full bg-slate-100 p-2 hover:bg-gold-400">
                    <XIcon size={18} />
                  </a>
                )}
                {member.facebook && (
                  <a href={member.facebook} aria-label="Facebook" className="rounded-full bg-slate-100 p-2 hover:bg-gold-400">
                    <FacebookIcon size={18} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
