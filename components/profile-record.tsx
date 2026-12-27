import { Award, BadgeCheck, CalendarDays, GraduationCap } from 'lucide-react';
import { awards, certificates, education, events } from '@/lib/profile-data';
import { Timeline } from './timeline';

const groups = [
  { title: 'Accomplishments', icon: Award, items: awards },
  { title: 'Events & roles', icon: CalendarDays, items: events },
  { title: 'Education', icon: GraduationCap, items: education },
  { title: 'Certificates', icon: BadgeCheck, items: certificates },
];

export function ProfileRecord() {
  return <div className="record-grid">
    {groups.map(({ title, icon: Icon, items }) => <section key={title} className="record-col">
      <h3 className="reveal"><span aria-hidden="true"><Icon size={18}/></span>{title}</h3>
      <Timeline items={items} compact/>
    </section>)}
  </div>;
}
