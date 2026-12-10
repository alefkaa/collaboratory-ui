import { Button } from './components/Button/Button'

function App() {
  return (
    <main className="p-10 flex flex-col gap-6">
      <div className="flex gap-3 items-center">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
      <div className="flex gap-3 items-center">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex gap-3 items-center">
        <Button disabled>Disabled</Button>
        <Button loading>Saving</Button>
      </div>
    </main>
  )
}

export default App