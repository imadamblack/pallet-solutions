import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { info } from '../../info';

import ico01 from '/public/landing/icons/01.png';
import ico02 from '/public/landing/icons/02.png';
import ico03 from '/public/landing/icons/03.png';
import ico05 from '/public/landing/icons/05.png';
import ico06 from '/public/landing/icons/06.png';
import ico07 from '/public/landing/icons/07.png';

import OptInForm from '../components/form/opt-in-form';
import Link from 'next/link';
import Blockbuster from '../components/blockbuster';
import Faqs from '../components/faqs';

export default function Index() {
  const [lastClick, setLastClick] = useState('');
  const [slide, setSlide] = useState(0);
  const trackRef = useRef(null);

  const goToContact = (origin) => {
    setLastClick(origin);
    const el = document.getElementById('am-contact');
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('trackCustom', 'CTA_Click', {origin});
    }
  };

  const content = {
    hero: {
      id: 'hero',
      type: 'hero',
      banner: {
        title: 'Pallets siempre en stock para que tu operación logística nunca se detenga',
      },
      content: {
        paragraph:
          'Deja de perder tiempo y dinero con proveedores que no cumplen. <br/><br/>Pallets nuevos y reciclados, a la medida que necesitas, con calidad garantizada y disponibilidad todo el año para que tu logística nunca se frene.',
      },
      cta: {
        main: 'Pide tu muestra',
        second: 'Solicita una muestra gratis y pruébanos sin riesgo',
      },
    },
    beneficios: {
      id: 'beneficios',
      type: 'normal',
      banner: {
        title: 'Que tu almacén nunca se detenga por falta de pallets.',
        description: 'Disponibilidad, medidas correctas y validación previa.',
      },
      content: {
        paragraph: '',
        items: [
          {
            ico: ico01,
            title: 'Tarimas en stock todo el año',
            description: 'Abasto constante para clientes frecuentes.',
          },
          {
            ico: ico02,
            title: 'Medidas estándar y a medida',
            description: 'Diseño según tus equipos, racks y rutas.',
          },
          {
            ico: ico03,
            title: 'Muestras previas para aprobación',
            description: 'Valida calidad y medidas antes de producir.',
          },
        ],
      },
    },
    catalogo: {
      id: 'catalogo',
      type: 'custom',
      banner: {
        title: 'Aptas para transporte, racks, centros de distribución y exportación',
      },
      content: {
        paragraph:
          'Diferentes modelos recicladas y reacondicionadas, listas para cumplir con cualquier exigencia logística.',
        items: [
          {
            title: 'Tacón Chico: Segunda',
            price: 'Desde $195',
            description: 'Ideal para movimientos internos.',
            specs: ['Carga 750kg', 'Uso Interno'],
          },
          {
            title: 'Tacón Chico: Primera',
            price: 'Desde $225',
            description: 'Para operaciones con rotación media.',
            specs: ['Carga 850kg', 'Rotación media'],
          },
          {
            title: 'Tacón Grande',
            price: 'Desde $320',
            description: 'Para cargas pesadas y almacenaje prolongado.',
            specs: ['Carga 1600kg', 'Pesada / Rack'],
          },
          {
            title: 'Tipo Euro',
            price: 'Desde $195',
            description: 'Estándar europeo para exportación.',
            specs: ['Carga 1250kg', 'Exportación'],
          },
          {
            title: 'Barrote: Segunda',
            price: 'Desde $225',
            description: 'Para movimientos frecuentes.',
            specs: ['Carga 800kg', 'Frecuencia alta'],
          },
          {
            title: 'Barrote: Primera',
            price: 'Desde $255',
            description: 'Para cargas semipesadas.',
            specs: ['Carga 900kg', 'Semipesada'],
          },
          {
            title: 'Especial 44” × 56”',
            price: 'Desde $277',
            description: 'Dimensión especial para optimizar espacio.',
            specs: ['Carga 1250kg', 'Medidas 44x56in'],
          },
        ],
      },
    },
    testimonios: {
      id: 'testimonios',
      type: 'normal',
      banner: {
        title: 'Nuestros clientes lo dicen mejor que nosotros',
        description: '',
      },
      content: {
        paragraph: '',
        items: [
          {
            title: 'Antonio G. — Jefe de Compras (Automotriz)',
            description:
              '“Pensé que cambiar de proveedor era arriesgado... ahora veo que era más riesgoso seguir igual. Nos resolvieron sin complicaciones.”',
          },
          {
            title: 'Beatriz M. — Gerente de Logística (Retail)',
            description:
              '“Mandaron la muestra, probamos y quedó validada sin ajustes. Desde entonces no hemos tenido un solo rechazo en recepción.”',
          },
          {
            title: 'Eduardo L. — Director de Operaciones (Agroexportación)',
            description:
              '“Cumplen lo que prometen. Escuchan, proponen mejoras y entregan puntual. Así sí da gusto.”',
          },
        ],
      },
    },
    garantias: {
      id: 'garantias',
      type: 'normal',
      banner: {
        title: 'Quédate tranquilo, nuestra experiencia respalda tu operación',
        description: '',
      },
      content: {
        paragraph: '',
        items: [
          {title: 'HT / ISPM-15', description: 'Tratamiento para exportación.', img: ico05},
          {title: 'Stock asegurado', description: 'Abasto para clientes frecuentes.', img: ico06},
          {title: '500,000+ tarimas', description: 'Entregadas sin sorpresas.', img: ico07},
        ],
      },
    },
    cobertura: {
      id: 'cobertura',
      type: 'normal',
      banner: {
        title: 'Cobertura en los polos industriales clave',
        description: 'Entregas estratégicas en el país.',
      },
      content: {
        paragraph: '',
        items: [
          { title: 'Aguascalientes' },
          { title: 'Guadalajara' },
          { title: 'Manzanillo' },
          { title: 'Lázaro Cárdenas' },
          { title: 'Nuevo León' },
          { title: 'San Luis Potosí' },
          { title: 'Querétaro' },
          { title: 'Estado de México' },
          { title: 'Ciudad de México' },
          { title: 'Hidalgo' },
          { title: 'Villa Hermosa' },
          { title: 'Mérida' },
        ]
      },
    },
    faqs: {
      id: 'faqs',
      type: 'faqs',
      banner: {
        title: 'Si tienes dudas, probablemente estén aquí',
        description: '',
      },
      content: {
        paragraph: '',
        items: [
          {q: '¿Cuál es el pedido mínimo?', a: 'Pedidos desde 100 piezas.'},
          {
            q: '¿Puedo pedir una muestra sin compromiso?',
            a:
              'Sí. Recomendado para validar calidad y medidas antes de producir.',
          },
          {
            q: '¿Qué tipo de tarimas manejan?',
            a:
              'Tacón chico/grande, barrote, tipo Euro y diseños especiales a la medida.',
          },
          {
            q: '¿Entregan en todo México?',
            a:
              'Cobertura estratégica: CDMX, Edo. Méx., NL, SLP, Querétaro, Guadalajara, Veracruz, Lázaro Cárdenas, Manzanillo.',
          },
          {
            q: '¿Qué pasa si la tarima no cumple?',
            a:
              'Garantía de cumplimiento técnico: repetimos el lote o corregimos sin costo.',
          },
        ],
      },
    },
    cta: {
      id: 'cta',
      type: 'form',
      banner: {
        title: 'Cotiza hoy tus pallets y mantén tu operación logística sin pausas.',
        description: 'Pedidos desde 100 unidades.',
      },
      content: {
        paragraph: 'Pide tu muestra gratis y pruébanos sin riesgo.',
        items: [],
      },
    },
  };

  const {hero, beneficios, catalogo, testimonios, garantias, cobertura, faqs, cta} = content;

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[72rem] w-full flex flex-col md:justify-end items-center bg-brand-1">
        <div className="relative min-h-[32rem] flex-grow w-full md:absolute top-0 inset-x-0 bottom-1/2 md:bottom-0">
          <div
            className="w-full h-[16rem] md:h-[32rem] bottom-0 absolute bg-gradient-to-t from-brand-1 md:from-black md:via-black to-transparent md:opacity-60 z-10"/>
          <Image src="/landing/hero.png" layout="fill" className="object-cover object-right"/>
        </div>

        <div className="container min-h-[40rem] w-full text-left md:text-center text-white z-10 p-8">
          <h1
            className="md:w-2/3 md:mx-auto relative font-bold ft-11 text-white [text-shadow:_2px_2px_0_rgb(0_0_0_/_20%)]">
            {hero.banner.title}
          </h1>
          <p className="ft-3 mt-16">{hero.banner.description}</p>

          <div className="flex flex-col justify-start md:justify-center items-start md:items-center mt-20">
            <Link href="#contact">
              <a onClick={() => setLastClick('benefits')} className="button mb-4">{hero.cta.main ?? 'Contáctanos'}</a>
            </Link>
            <p className="-ft-1">{hero.cta.second}</p>
            <p className="material-icons animate-bounce"><span className="ft-9">expand_more</span></p>
          </div>
        </div>
      </section>

      <section className="py-40 bg-[url('/landing/bg.jpg')] bg-center bg-cover">
        <div className="reading-container">
          <p className="ft-2 font-semibold" dangerouslySetInnerHTML={{__html: hero.content.paragraph}}/>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios">
        <Blockbuster
          background={`bg-[url('/landing/beneficios.png')]`}
          title={beneficios.banner.title}
          description={beneficios.banner.description}
        />
        <div className="container my-40">
          {beneficios.content.paragraph &&
            <p className="reading-container ft-2 text-center my-20">{beneficios.content.paragraph}</p>}
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {beneficios.content.items.map((i, idx) =>
              <div
                id={`beneficio-${idx}`}
                className="relative flex flex-col gap-8 w-full p-20 bg-white rounded-t-[4rem] rounded-br-[4rem] border-4 border-yellow-400">
                {i.ico &&
                  <div className="w-1/4 p-4 border-2 border-yellow-500 rounded-full">
                    <div className="relative w-full h-full pt-[100%]">
                      <Image src={i.ico} layout="fill" objectFit="contain" className="p-8"/>
                    </div>
                  </div>
                }
                <h3 className="ft-3 flex-grow">{i.title}</h3>
                <p className="ft-1">{i.description}</p>
              </div>,
            )}
          </div>
          <div className="flex flex-col justify-start md:justify-center items-start md:items-center mt-20">
            <Link href="#contact">
              <a onClick={() => setLastClick('benefits')} className="button mb-4">{hero.cta.main ?? 'Contáctanos'}</a>
            </Link>
            <p className="-ft-1">{hero.cta.second}</p>
          </div>
        </div>
      </section>

      {/* CATALOGO */}
      <section id="catalogo">
        <Blockbuster
          background={`bg-[url('/landing/catalogo.png')]`}
          title={catalogo.banner.title}
          description={catalogo.banner.description}
        />
        <div className="container my-40">
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-16 items-stretch">
            <div className="flex flex-col bg-yellow-400 border-2 border-yellow-500 rounded-3xl w-full gap-8 p-8">
              <p className="ft-2 font-semibold">{catalogo.content.paragraph}</p>
            </div>
            {catalogo.content.items.map((i, idx) =>
              <div className="flex flex-col w-full gap-4">
                <div>
                  <div className="relative bg-yellow-400 border border-yellow-500 rounded-3xl shadow-md">
                    <h3 className="ft-0 p-8 text-center">
                      {i.title}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-col border border-neutral-800 rounded-3xl pt-20 p-8 flex-grow gap-4">
                  <p>{i.description}</p>
                  <ul className="flex-grow">{i.specs.map(s => <li>— {s}</li>)}</ul>
                  {/*<p className="ft-2 font-semibold mt-20 p-4 rounded-2xl bg-yellow-400 text-center shadow-md">{i.price}</p>*/}
                </div>
              </div>,
            )}
          </div>
          <div className="flex flex-col justify-start md:justify-center items-start md:items-center mt-20">
            <Link href="#contact">
              <a onClick={() => setLastClick('catalogo')} className="button mb-4">{hero.cta.main ?? 'Contáctanos'}</a>
            </Link>
            <p className="-ft-1">{hero.cta.second}</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section id="testimonios">
        <Blockbuster
          background={`bg-[url('/landing/testimonios.png')]`}
          title={testimonios.banner.title}
          description={testimonios.banner.description}
        />
        <div className="container my-40">
          <div className="grid md:grid-cols-3 gap-16 items-stretch">
            {testimonios.content.items.map((i, idx) =>
              <div className="relative flex flex-col bg-yellow-400 p-12 border border-yellow-500 rounded-3xl shadow-md">
                <p className="!text-[16rem] absolute -top-28 -left-2 text-brand-2 material-icons">format_quote</p>
                <p className="font-medium flex-grow my-20">{i.description}</p>
                <p className="ft-0 text-right">
                  {i.title}
                </p>
              </div>,
            )}
          </div>
          <div className="flex flex-col justify-start md:justify-center items-start md:items-center mt-20">
            <Link href="#contact">
              <a onClick={() => setLastClick('testimonios')} className="button mb-4">{hero.cta.main ?? 'Contáctanos'}</a>
            </Link>
            <p className="-ft-1">{hero.cta.second}</p>
          </div>
        </div>
      </section>

      {/* GARANTIAS */}
      <section id="garantias">
        <Blockbuster
          background={`bg-[url('/landing/garantias.png')]`}
          title={garantias.banner.title}
          description={garantias.banner.description}
        />
        <div className="container my-40">
          <div className="grid md:grid-cols-3 gap-16 items-stretch">
            {garantias.content.items.map((i, idx) =>
              <div className="flex md:flex-col items-center md:justify-start gap-12">
                <div
                  className="bg-yellow-400 border-2 border-yellow-500 w-1/4 md:h-[16rem] md:w-[16rem] rounded-full overflow-hidden p-6 md:p-12">
                  <div className="relative w-full pt-[100%]">
                    <Image src={i.img} layout="fill" objectFit="contain"/>
                  </div>
                </div>
                <div className="relative w-3/4 md:w-full flex flex-col flex-grow p-12 border-2 rounded-3xl shadow-md">
                  <h3>{i.title}</h3>
                  <p>{i.description}</p>
                </div>
              </div>,
            )}
          </div>
          <div className="flex flex-col justify-start md:justify-center items-start md:items-center mt-20">
            <Link href="#contact">
              <a onClick={() => setLastClick('garantias')} className="button mb-4">{hero.cta.main ?? 'Contáctanos'}</a>
            </Link>
            <p className="-ft-1">{hero.cta.second}</p>
          </div>
        </div>
      </section>

      {/* COBERTURA */}
      <section id="cobertura">
        <Blockbuster
          background={`bg-[url('/landing/cobertura.png')]`}
          title={cobertura.banner.title}
          description={cobertura.banner.description}
        />
        <div className="container my-40">
          <div className="grid md:grid-cols-3 gap-16 items-stretch">
            {cobertura.content.items.map((i, idx) =>
              <div className="flex md:flex-col items-center md:justify-start gap-12">
                <div className="relative w-3/4 md:w-full flex flex-col flex-grow p-12 border-2 rounded-3xl shadow-md">
                  <h3 className="ft-2">{i.title}</h3>
                </div>
              </div>,
            )}
          </div>
          <div className="flex flex-col justify-start md:justify-center items-start md:items-center mt-20">
            <Link href="#contact">
              <a onClick={() => setLastClick('cobertura')} className="button mb-4">{hero.cta.main ?? 'Contáctanos'}</a>
            </Link>
            <p className="-ft-1">{hero.cta.second}</p>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section id="faqs">
        <Blockbuster
          background={`bg-[url('/landing/faqs.png')]`}
          title={faqs.banner.title}
          description={faqs.banner.description}
        />
        <div className="container my-40">
          <Faqs questions={faqs.content.items}/>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t-4 border-brand-1 bg-[url('/landing/bg.jpg')] bg-center bg-cover py-20">
        <div className="container">
          <div className="w-full md:w-1/2 mx-auto">
            <h2 className="!font-bold text-brand-1">
              {cta.banner.title}
            </h2>
            <div className="mt-20 mb-12">
              <p className="ft-1 font-semibold text-brand-1">{cta.banner.description}</p>
              <p className="ft-1 font-semibold text-brand-1">{cta.content.paragraph}</p>
            </div>
            <OptInForm
              lastClick={lastClick}
            />
          </div>
        </div>
      </section>


    </>
  );
}
