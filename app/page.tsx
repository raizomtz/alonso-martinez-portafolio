import Hero from '@/components/Hero';
import Perfil from '@/components/Perfil';
import Experiencia from '@/components/Experiencia';
import Proyectos from '@/components/Proyectos';
import Contacto from '@/components/Contacto';

export default function Home() {
  return (
    <div>
      <Hero />
      <Perfil />
      <Experiencia />
      <Proyectos />
      <Contacto />
    </div>
  );
}