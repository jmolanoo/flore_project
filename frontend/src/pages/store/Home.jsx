import Carousel from '../../components/store/home/Carousel'
import ChooseUs from '../../components/store/home/ChooseUs'
import Outstanding from '../../components/store/home/Outstanding'
import FindUs from '../../components/store/common/FindUs'
import SpawnAnimation from '../../components/store/common/SpawnAnimation';
import map from '../../assets/img/common/find-us/map.jpg'

const Home = () => {

  return (
    <>
      <Carousel />
      <SpawnAnimation>
        <ChooseUs />
      </SpawnAnimation>
      <SpawnAnimation>
        <Outstanding />
      </SpawnAnimation>
      <SpawnAnimation>
        <FindUs />
      </SpawnAnimation>
    </>
  )
}

export default Home