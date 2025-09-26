import CoinDetail from '../../components/CoinsDetail'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function CoinPage({ params }: PageProps) {
  const { id } = await params
  return <div className='bg-gray-900 min-h-screen'>
    <CoinDetail coinId={id} />
    </div>
}