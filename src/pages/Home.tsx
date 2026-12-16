import DealtIn from '../components/home/wow/DealtIn'
import Finale from '../components/home/wow/Finale'
import Hero from '../components/home/wow/Hero'
import PlayWith from '../components/home/wow/PlayWith'
import SafeAndShop from '../components/home/wow/SafeAndShop'
import Tongues from '../components/home/wow/Tongues'
import TwoGames from '../components/home/wow/TwoGames'
import Vault from '../components/home/wow/Vault'
import WatchIt from '../components/home/wow/WatchIt'

/**
 * The home page (home-wow-1215): a film poster, a card to turn over (the round explains the game by being played), the
 * two games, a creator's video, friends or strangers (#join), the collection, the ten languages, safety and the shop,
 * the last word. Edge to edge, one idea per screen. Each section keeps its own words (src/components/home/wow) and its
 * LIVE switches (src/lib/legalRelease.ts).
 */
const Home = () => (
  <>
    <Hero />
    <DealtIn />
    <TwoGames />
    <WatchIt />
    <PlayWith />
    <Vault />
    <Tongues />
    <SafeAndShop />
    <Finale />
  </>
)

export default Home
