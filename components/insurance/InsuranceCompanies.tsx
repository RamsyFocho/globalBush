import { Card } from '@/components/ui/card'
import Image from 'next/image'

const Cards = [
  {
    id: 1,
    title: 'Allianz Travel',
    description:
      'Comprehensive coverage with excellent customer service and global assistance network. The International Leader of Medical Assistance in the world with 72,500,000 files processed per year.',
    image: '/images/insurance/insurance-company/allianz.png',
  },
  {
    id: 2,
    title: 'AXA',
    description:
      'The 3rd International Leader of Medical Assistance in the world with 12,000,000 files processed per year.',
    image: '/images/insurance/insurance-company/axa.png',
  },
  {
    id: 3,
    title: 'mutaide',
    description:
      'MUTUAIDE, part of Groupama (over 11,000,000 customers) that has specialized in Medical Assistance for over 40 years',
    image: '/images/insurance/insurance-company/mutaide.png',
  },
  {
    id: 4,
    title: 'Europ Assistance',
    description:
      'The 2nd International Leader of Medical Assistance in the world with 15,100,000 files processed per year.',
    image: '/images/insurance/insurance-company/europ-assistance.png',
  },
]
export function InsuranceCompanies() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold mb-4">
              Best travel insurance companies
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At GlobalBush, our commitment to providing the best travel insurance
              is fortified by our strategic collaborations with the world's
              largest insurers. Partnering with leaders in the insurance
              industry, we bring the strength and reliability of these global
              giants directly to our clients. This alliance enables us to offer
              a wide range of insurance solutions that stand out for their
              excellence, ensuring that our customers receive the best-in-class
              travel coverage. With a focus on quality, innovation, and customer
              satisfaction, our partnerships with these esteemed insurers
              underscore our dedication to delivering unparalleled travel
              insurance solutions that safeguard our clients on their global
              journeys.
            </p>
          </div>

          {/* Insurance Cards */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {Cards.map((card) => (
              <Card
                key={card.id}
                className="p-6 bg-card hover:shadow-lg transition-shadow"
              >
                <div className="w-[4rem] h-[4rem] rounded-lg mb-4 flex items-center justify-center ">
                  <Image
                    src={card.image}
                    alt="Allianz Travel Insurance | GlobalBushTravel"
                    width={70}
                    height={70}
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {card.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
