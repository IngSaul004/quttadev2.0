import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Servicios from '@/components/Servicios'
import ProyectoDestacado from '@/components/ProyectoDestacado'
import SobreNosotros from '@/components/sobreNosotros'
import Contacto from '@/components/Contacto'
import WhatsappContacto from '@/components/WhatsappContacto'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Servicios />
      <ProyectoDestacado />
      <SobreNosotros />
      <Contacto />
      <WhatsappContacto />
    </main>
  )
}