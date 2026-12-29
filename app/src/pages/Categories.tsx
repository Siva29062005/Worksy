import { CategoryCard } from '../components/cards'
import { Container, PageHeader } from '../components/ui'
import { categories } from '../data/demo'

export default function Categories() {
  return (
    <>
      <PageHeader title="Categories">Find projects and talent across nine disciplines.</PageHeader>
      <Container className="grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => <CategoryCard key={c.slug} c={c} />)}
      </Container>
    </>
  )
}
