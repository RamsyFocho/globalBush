import { FileText, Shield, Award } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: FileText,
      title: "Compare travel insurance",
      description: "Get quotes from top insurers and compare coverage options that fit your needs and budget.",
    },
    {
      icon: Shield,
      title: "Fill out a form",
      description: "Complete our simple online application with your travel details and personal information.",
    },
    {
      icon: Award,
      title: "Receive your certificate",
      description: "Get instant confirmation and your insurance certificate delivered to your email immediately.",
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">How travel insurance works</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                    <step.icon className="h-6 w-6 text-secondary-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/images/insurance/insurance-travel.png"
              alt="Family traveling with insurance protection | GlobalBushTravel"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
