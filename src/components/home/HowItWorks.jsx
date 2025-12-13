export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Évitez les erreurs coûteuses",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt."
    },
    {
      number: "2",
      title: "Trouvez la bonne voiture plus vite",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt."
    },
    {
      number: "3",
      title: "En savoir plus, payer moins",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt."
    },
    {
      number: "4",
      title: "En savoir plus, payer moins",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt."
    }
  ]

  return (
    <section className="py-20 bg-blue-50 dark:bg-gray-800 section-padding">
      <div className="container-max">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
          Comment ça marche ?
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-16 text-lg">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-4xl font-bold text-white">{step.number}</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

