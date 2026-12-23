import ProductGallery from "../../components/ProductGallery";
import Inquiry from "../../components/Inquiry";
import {
  ProductSpecifications,
  ProductOrderDetails,
  productCopy,
} from "../../components/ProductSpecifications";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, categories, siteUrl, imageUrl } from "../../data";
import { metadata as meta, JsonLd } from "../../seo";
import { Breadcrumbs, ProductGrid, FAQ } from "../../components/Common";
import BearBottle320Detail from "../../components/BearBottle320Detail";
import BearBottle250Detail from "../../components/BearBottle250Detail";
import RibbedBottle180Detail from "../../components/RibbedBottle180Detail";
import HexagonBottle360Detail from "../../components/HexagonBottle360Detail";
import WideMouthJar370Detail from "../../components/WideMouthJar370Detail";
import MiniGlassJar25Detail from "../../components/MiniGlassJar25Detail";
import HexagonGlassJarSeriesDetail from "../../components/HexagonGlassJarSeriesDetail";
import BeehiveGlassJarSeriesDetail from "../../components/BeehiveGlassJarSeriesDetail";
import CylindricalNozzleBottleSeriesDetail from "../../components/CylindricalNozzleBottleSeriesDetail";
import RibbedPetHoneyBottleSeriesDetail from "../../components/RibbedPetHoneyBottleSeriesDetail";
import CompactInvertedHoneyBottleSeriesDetail from "../../components/CompactInvertedHoneyBottleSeriesDetail";
import OvalInvertedHoneyBottle360Detail from "../../components/OvalInvertedHoneyBottle360Detail";
import HoneyJarsWithHandlesDetail from "../../components/HoneyJarsWithHandlesDetail";
import SquarePetHoneyJarsDetail from "../../components/SquarePetHoneyJarsDetail";
import SmallWideMouthHoneyJarsDetail from "../../components/SmallWideMouthHoneyJarsDetail";
import PetHoneyBearBottleOptionsDetail from "../../components/PetHoneyBearBottleOptionsDetail";
import PointedCapHoneyBottlesDetail from "../../components/PointedCapHoneyBottlesDetail";
import TallPetHoneyBottlesDetail from "../../components/TallPetHoneyBottlesDetail";
import FlatProfilePetHoneyBottlesDetail from "../../components/FlatProfilePetHoneyBottlesDetail";
import RibbedWideMouthPetHoneyJarsDetail from "../../components/RibbedWideMouthPetHoneyJarsDetail";
import BearBottle175Detail from "../../components/BearBottle175Detail";
import MiniPetNozzleBottlesDetail from "../../components/MiniPetNozzleBottlesDetail";
import WideMouthPetHoneyJarShapesDetail from "../../components/WideMouthPetHoneyJarShapesDetail";
import ScrewCapPetHoneyJarsDetail from "../../components/ScrewCapPetHoneyJarsDetail";
import AluminiumCapPetHoneyJarsDetail from "../../components/AluminiumCapPetHoneyJarsDetail";
import RoundPetHoneyJarsDetail from "../../components/RoundPetHoneyJarsDetail";
import MiniGlassHoneyJarShapesDetail from "../../components/MiniGlassHoneyJarShapesDetail";
import PetHoneyBottle360Detail from "../../components/PetHoneyBottle360Detail";
import OvalPetHoneyBottlesDetail from "../../components/OvalPetHoneyBottlesDetail";
import FlipTopHoneyBottleCapsDetail from "../../components/FlipTopHoneyBottleCapsDetail";
import PointedNozzleHoneyCapsDetail from "../../components/PointedNozzleHoneyCapsDetail";
import InvertedHoneyBottleValveCapsDetail from "../../components/InvertedHoneyBottleValveCapsDetail";
import PlasticScrewCapsHoneyJarsDetail from "../../components/PlasticScrewCapsHoneyJarsDetail";
import MetalTwistOffHoneyJarLidsDetail from "../../components/MetalTwistOffHoneyJarLidsDetail";
import AluminumScrewCapsHoneyJarsDetail from "../../components/AluminumScrewCapsHoneyJarsDetail";
import PetHoneySqueezeBottle250Detail from "../../components/PetHoneySqueezeBottle250Detail";
import PetHoneySqueezeBottle360Detail from "../../components/PetHoneySqueezeBottle360Detail";
import PetHoneyJar180Detail from "../../components/PetHoneyJar180Detail";
import PetHoneyBearBottle160Detail from "../../components/PetHoneyBearBottle160Detail";
import LdpeHoneySqueezeBottle720Detail from "../../components/LdpeHoneySqueezeBottle720Detail";
import PetInvertedHoneyBottle320Detail from "../../components/PetInvertedHoneyBottle320Detail";
import PetInvertedHoneyBottle360Detail from "../../components/PetInvertedHoneyBottle360Detail";
import PetHoneySqueezeBottle180Detail from "../../components/PetHoneySqueezeBottle180Detail";
import PetHoneySqueezeBottle250FlipTopDetail from "../../components/PetHoneySqueezeBottle250FlipTopDetail";
import PetInvertedHoneyBottle720Detail from "../../components/PetInvertedHoneyBottle720Detail";
import PetInvertedHoneyBottle355Detail from "../../components/PetInvertedHoneyBottle355Detail";
import PetHoneySqueezeBottle230Detail from "../../components/PetHoneySqueezeBottle230Detail";
import PetHoneySqueezeBottle186Detail from "../../components/PetHoneySqueezeBottle186Detail";
import PetHoneySqueezeBottle365Detail from "../../components/PetHoneySqueezeBottle365Detail";
import PetHoneySqueezeBottle730Detail from "../../components/PetHoneySqueezeBottle730Detail";
import PetHoneySqueezeBottle290Detail from "../../components/PetHoneySqueezeBottle290Detail";
import PetHoneySqueezeBottle490Detail from "../../components/PetHoneySqueezeBottle490Detail";
import PetHoneySqueezeBottle300NozzleDetail from "../../components/PetHoneySqueezeBottle300NozzleDetail";
import MiniPetHoneyBearBottle45Detail from "../../components/MiniPetHoneyBearBottle45Detail";
import PetHoneyBearBottle250Spp2051Detail from "../../components/PetHoneyBearBottle250Spp2051Detail";
import PetHoneySqueezeBottle250ValveDetail from "../../components/PetHoneySqueezeBottle250ValveDetail";
import PetHoneySqueezeBottle225ValveDetail from "../../components/PetHoneySqueezeBottle225ValveDetail";
import PetHoneySqueezeBottle420RestrictedDetail from "../../components/PetHoneySqueezeBottle420RestrictedDetail";
import PetInvertedHoneyBottle729RestrictedDetail from "../../components/PetInvertedHoneyBottle729RestrictedDetail";
import PetInvertedHoneyBottle730ValveRestrictedDetail from "../../components/PetInvertedHoneyBottle730ValveRestrictedDetail";
import PetHoneyBottle952RestrictedDetail from "../../components/PetHoneyBottle952RestrictedDetail";
import PetHoneySqueezeBottle290PointedNozzleDetail from "../../components/PetHoneySqueezeBottle290PointedNozzleDetail";
import PetHoneySqueezeBottle357PointedNozzleDetail from "../../components/PetHoneySqueezeBottle357PointedNozzleDetail";
import PetHoneySqueezeBottle183RedValveDetail from "../../components/PetHoneySqueezeBottle183RedValveDetail";
import PetInvertedHoneyBottle247GoldValveDetail from "../../components/PetInvertedHoneyBottle247GoldValveDetail";
import PeHoneySqueezeBottle346YellowFlipTopDetail from "../../components/PeHoneySqueezeBottle346YellowFlipTopDetail";
import PetMiniHoneyJar78ClampLidDetail from "../../components/PetMiniHoneyJar78ClampLidDetail";
import PpHoneyBeverageBottle306FlipTopSpoutDetail from "../../components/PpHoneyBeverageBottle306FlipTopSpoutDetail";
import PetRoundHoneyJar223WhiteScrewLidDetail from "../../components/PetRoundHoneyJar223WhiteScrewLidDetail";
import PetHoneySqueezeBottle368OrangeNozzleDetail from "../../components/PetHoneySqueezeBottle368OrangeNozzleDetail";
import PetHoneySqueezeBottle183YellowNozzleDetail from "../../components/PetHoneySqueezeBottle183YellowNozzleDetail";
import PetHoneySqueezeBottle375OrangeNozzleDetail from "../../components/PetHoneySqueezeBottle375OrangeNozzleDetail";
import PetHoneyJar498BlackPerforatedCapRestrictedDetail from "../../components/PetHoneyJar498BlackPerforatedCapRestrictedDetail";
import PetHoneyJar220GoldScrewLidDetail from "../../components/PetHoneyJar220GoldScrewLidDetail";
import PetHoneySqueezeBottle91YellowValveDetail from "../../components/PetHoneySqueezeBottle91YellowValveDetail";
import PetHoneyJar325WhiteTamperEvidentCapDetail from "../../components/PetHoneyJar325WhiteTamperEvidentCapDetail";
import PetHoneyJar750WhiteTamperEvidentCapDetail from "../../components/PetHoneyJar750WhiteTamperEvidentCapDetail";
import PetHoneyJar170BlackTamperEvidentCapDetail from "../../components/PetHoneyJar170BlackTamperEvidentCapDetail";
import PetHoneyJar170BrownBlackTamperEvidentCapDetail from "../../components/PetHoneyJar170BrownBlackTamperEvidentCapDetail";
import PetInvertedHoneyBottle354YellowStandUpCapDetail from "../../components/PetInvertedHoneyBottle354YellowStandUpCapDetail";
import PetHoneySqueezeBottle264YellowSiliconeValveDetail from "../../components/PetHoneySqueezeBottle264YellowSiliconeValveDetail";
import PetHoneySqueezeBottle257BlackFlipTopDetail from "../../components/PetHoneySqueezeBottle257BlackFlipTopDetail";
import PetHoneyJar353BrownTwoPieceCapDetail from "../../components/PetHoneyJar353BrownTwoPieceCapDetail";
import PetInvertedHoneyBottle356WhiteFlipTopDetail from "../../components/PetInvertedHoneyBottle356WhiteFlipTopDetail";
import PetHoneySqueezeBottle283WhiteFlipTopDetail from "../../components/PetHoneySqueezeBottle283WhiteFlipTopDetail";
import PetInvertedHoneyBottle225GoldValveDetail from "../../components/PetInvertedHoneyBottle225GoldValveDetail";
import PetHoneySqueezeBottle175YellowFlipTopDetail from "../../components/PetHoneySqueezeBottle175YellowFlipTopDetail";
import PetHoneySqueezeBottle369YellowFlipTopDetail from "../../components/PetHoneySqueezeBottle369YellowFlipTopDetail";
import PetHoneySqueezeBottle356YellowFlipTopDetail from "../../components/PetHoneySqueezeBottle356YellowFlipTopDetail";
import PetHoneySqueezeBottle320YellowFlipTopDetail from "../../components/PetHoneySqueezeBottle320YellowFlipTopDetail";
import PetHoneyBottle500TamperEvidentSpoutDetail from "../../components/PetHoneyBottle500TamperEvidentSpoutDetail";
import PetHoneyJar195BlackTamperEvidentCapDetail from "../../components/PetHoneyJar195BlackTamperEvidentCapDetail";
import PetHoneyJar360BrownBlackTamperEvidentCapDetail from "../../components/PetHoneyJar360BrownBlackTamperEvidentCapDetail";
import PetHoneyJar183WhiteFlipTopDetail from "../../components/PetHoneyJar183WhiteFlipTopDetail";
import PetHoneyBearBottle235YellowFlipTopDetail from "../../components/PetHoneyBearBottle235YellowFlipTopDetail";
import PetHoneySqueezeBottle270YellowFlipTopDetail from "../../components/PetHoneySqueezeBottle270YellowFlipTopDetail";
import PetPigHoneyBottle420RestrictedDetail from "../../components/PetPigHoneyBottle420RestrictedDetail";
import PetHoneyBottle190YellowValveCapDetail from "../../components/PetHoneyBottle190YellowValveCapDetail";
import PetHoneyBottle245OrangeFlipTopDetail from "../../components/PetHoneyBottle245OrangeFlipTopDetail";
import PetInvertedHoneyBearBottle168RestrictedDetail from "../../components/PetInvertedHoneyBearBottle168RestrictedDetail";
import PetInvertedHoneyBottle148RestrictedDetail from "../../components/PetInvertedHoneyBottle148RestrictedDetail";
import AbsHoneycombBox112Detail from "../../components/AbsHoneycombBox112Detail";
import GlassBeehiveHoneyJarRangeDetail from "../../components/GlassBeehiveHoneyJarRangeDetail";
import HexagonalGlassHoneyJar85Detail from "../../components/HexagonalGlassHoneyJar85Detail";
import HexagonalGlassHoneyJar100Detail from "../../components/HexagonalGlassHoneyJar100Detail";
import HexagonalGlassHoneyJar180Detail from "../../components/HexagonalGlassHoneyJar180Detail";
import SquareGlassHoneyJar80Detail from "../../components/SquareGlassHoneyJar80Detail";
import SquareGlassHoneyJar100Detail from "../../components/SquareGlassHoneyJar100Detail";
import RoundedSquareGlassHoneyJar100Detail from "../../components/RoundedSquareGlassHoneyJar100Detail";
import PeHoneyJug3kgDetail from "../../components/PeHoneyJug3kgDetail";
import PetHoneyBearBottle240BlackFlipTopDetail from "../../components/PetHoneyBearBottle240BlackFlipTopDetail";
import PetInvertedHoneyBottle240YellowStandUpCapDetail from "../../components/PetInvertedHoneyBottle240YellowStandUpCapDetail";
import PetHotHoneyBottle240BlackNozzleCapDetail from "../../components/PetHotHoneyBottle240BlackNozzleCapDetail";
import PetInvertedHoneyBottle270BlackStandUpCapDetail from "../../components/PetInvertedHoneyBottle270BlackStandUpCapDetail";
import PetHoneySqueezeBottle320GreenFlipTopDetail from "../../components/PetHoneySqueezeBottle320GreenFlipTopDetail";
import PetHoneySqueezeBottle640OrangeFlipTopDetail from "../../components/PetHoneySqueezeBottle640OrangeFlipTopDetail";
import PetUpsideDownHoneyBottle240WideYellowCapDetail from "../../components/PetUpsideDownHoneyBottle240WideYellowCapDetail";
import PetHoneySqueezeBottle265YellowTwistNozzleDetail from "../../components/PetHoneySqueezeBottle265YellowTwistNozzleDetail";
import PetInvertedHoneyBottle285WideYellowCapDetail from "../../components/PetInvertedHoneyBottle285WideYellowCapDetail";
import PetHoneySqueezeBottle155YellowTwistNozzleDetail from "../../components/PetHoneySqueezeBottle155YellowTwistNozzleDetail";
import PetInvertedHoneyBottle360WideYellowFlipTopDetail from "../../components/PetInvertedHoneyBottle360WideYellowFlipTopDetail";
import BrownPetHoneyBottle720OrangeTamperEvidentFlipTopDetail from "../../components/BrownPetHoneyBottle720OrangeTamperEvidentFlipTopDetail";
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = products.find((p) => p.slug === params.slug);
  if (!p) return {};
  const title = p.slug === "720ml-brown-pet-honey-bottle-orange-tamper-evident-flip-top-cap"
    ? "720 mL Brown PET Honey Bottle | Orange Cap"
    : p.slug === "360ml-clear-pet-inverted-honey-bottle-wide-yellow-flip-top-cap"
    ? "360 mL PET Inverted Honey Bottle | Yellow Cap"
    : p.slug === "155ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap"
    ? "155 mL PET Honey Squeeze Bottle | Twist Nozzle"
    : p.slug === "285ml-clear-pet-inverted-honey-bottle-wide-yellow-stand-up-cap"
    ? "285 mL PET Inverted Honey Bottle | Yellow Cap"
    : p.slug === "265ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap"
    ? "265 mL PET Honey Squeeze Bottle | Twist Nozzle"
    : p.slug === "240ml-clear-pet-upside-down-honey-bottle-wide-yellow-flip-top-cap"
    ? "240 mL PET Upside-Down Honey Bottle | Yellow Cap"
    : p.slug === "640ml-clear-pet-honey-squeeze-bottle-orange-flip-top-cap"
    ? "640 mL PET Honey Squeeze Bottle | Orange Cap"
    : p.slug === "320ml-clear-pet-honey-squeeze-bottle-green-flip-top-cap"
    ? "320 mL PET Honey Squeeze Bottle | Green Cap"
    : p.slug === "270ml-clear-pet-inverted-honey-squeeze-bottle-black-stand-up-cap"
    ? "270 mL PET Inverted Honey Bottle | Black Cap"
    : p.slug === "240ml-clear-pet-hot-honey-squeeze-bottle-black-nozzle-cap"
    ? "240 mL PET Hot Honey Bottle | Black Nozzle Cap"
    : p.slug === "240ml-clear-pet-inverted-honey-bottle-yellow-stand-up-cap"
    ? "240 mL PET Inverted Honey Bottle | Yellow Cap"
    : p.slug === "240ml-clear-pet-honey-bear-bottle-black-flip-top-cap"
    ? "240 mL PET Honey Bear Bottle | Black Flip-Top"
    : p.slug === "3kg-natural-pe-honey-jug-handle-yellow-screw-cap"
    ? "3 kg PE Honey Jug with Handle & Yellow Cap"
    : p.slug === "100ml-rounded-square-glass-honey-jar-black-lid"
    ? "100 mL Rounded Square Glass Jar | YGS-SPP0588"
    : p.slug === "100ml-square-glass-honey-jar-black-lid"
    ? "100 mL Square Glass Honey Jar | YGS-SPP0587"
    : p.slug === "80ml-square-glass-honey-jar-black-lid"
    ? "80 mL Square Glass Honey Jar | YGS-SPP0586"
    : p.slug === "180ml-hexagonal-glass-honey-jar-black-lid"
    ? "180 mL Hexagonal Glass Honey Jar | YGS-SPP0585"
    : p.slug === "100ml-hexagonal-glass-honey-jar-black-lid"
    ? "100 mL Hexagonal Glass Honey Jar | YGS-SPP0584"
    : p.slug === "85ml-hexagonal-glass-honey-jar-black-lid"
    ? "85 mL Hexagonal Glass Honey Jar | YGS-SPP0583"
    : p.slug === "glass-beehive-honey-jars-black-lids"
    ? "Glass Beehive Honey Jars | 4 Sizes & Custom Options"
    : p.slug === "112mm-ivory-abs-honeycomb-box-clear-ps-snap-on-lid"
    ? "112 mm ABS Honeycomb Box with Clear Lid | H-07"
    : p.slug === "148ml-clear-pet-inverted-honey-squeeze-bottle-white-38mm-flip-top-stand-up-cap"
    ? "148 mL PET Inverted Honey Squeeze Bottle | YGS-SPP2859"
    : p.slug === "168ml-clear-pet-inverted-honey-bear-bottle-yellow-37-400-flip-top-cap"
    ? "168 mL PET Inverted Honey Bear Bottle | YGS-SPP2849"
    : p.slug === "245ml-clear-pet-honey-bottle-orange-flip-top-dispensing-cap"
    ? "245 mL PET Honey Bottle | YGS-SPP2644"
    : p.slug === "190ml-clear-pet-honey-bottle-yellow-36-5-400-silicone-valve-flip-top-cap"
    ? "190 mL PET Honey Bottle with Valve Cap | YGS-SPP2618"
    : p.slug === "420ml-clear-pet-pig-shaped-honey-bottle-natural-38mm-tamper-evident-cap"
    ? "420 mL PET Pig-Shaped Honey Bottle | YGS-SPP2593"
    : p.slug === "270ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
    ? "270 mL PET Honey Squeeze Bottle | YGS-SPP2390"
    : p.slug === "235ml-clear-pet-honey-bear-bottle-yellow-37-400-flip-top-cap"
    ? "235 mL PET Honey Bear Bottle | YGS-SPP2286"
    : p.slug === "183ml-clear-pet-honey-jar-white-37-400-flip-top-cap"
    ? "183 mL Clear PET Honey Jar | YGS-SPP1988"
    : p.slug === "360ml-brown-pet-honey-jar-black-63mm-tamper-evident-cap"
    ? "360 mL Brown PET Honey Jar | YGS-SPP1968-Z"
    : p.slug === "195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap"
    ? "195 mL Black PET Honey Jar | YGS-SPP1967"
    : p.slug === "500ml-clear-pet-honey-bottle-clear-tamper-evident-spout-cap"
    ? "500 mL PET Honey Bottle with Spout Cap | YGS-SPP1794"
    : p.slug === "320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
    ? "320 mL PET Honey Squeeze Bottle | YGS-SPP1658"
    : p.slug === "356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
    ? "356 mL PET Honey Squeeze Bottle | YGS-SPP1640"
    : p.slug === "369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
    ? "369 mL PET Honey Squeeze Bottle | YGS-SPP1612"
    : p.slug === "175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
    ? "175 mL PET Honey Squeeze Bottle | YGS-SPP1477"
    : p.slug === "225ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap"
    ? "225 mL Inverted PET Honey Bottle | YGS-SPP1229"
    : p.slug === "283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap"
    ? "283 mL PET Honey Squeeze Bottle | YGS-SPP0833"
    : p.slug === "356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap"
    ? "356 mL Inverted PET Honey Bottle | YGS-SPP0832"
    : p.slug === "353ml-clear-pet-honey-jar-brown-two-piece-protective-cap"
    ? "353 mL Clear PET Honey Jar | YGS-SPP0010 Two-Piece Cap"
    : p.slug === "257ml-clear-pet-honey-squeeze-bottle-black-38-400-flip-top-cap"
    ? "257 mL PET Honey Squeeze Bottle | GF-030 Black Cap"
    : p.slug === "264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap"
    ? "264 mL PET Honey Squeeze Bottle | GF-025 Valve Cap"
    : p.slug === "354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap"
    ? "354 mL PET Inverted Honey Bottle | G-32 Yellow Cap"
    : p.slug === "ribbed-honey-squeeze-bottle-180ml"
    ? "183 mL Clear PET Honey Squeeze Bottle with Yellow Silicone Valve Flip-Top Cap"
    : p.slug === "170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap"
    ? "170 mL Brown PET Honey Jar | FD-99Z Black Cap"
    : p.slug === "170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap"
    ? "170 mL Clear PET Honey Jar | FD-99 Black Cap"
    : p.slug === "750ml-clear-pet-honey-jar-white-82mm-tamper-evident-cap"
    ? "750 mL Clear PET Honey Jar | FD-98 82 mm Cap"
    : p.slug === "325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap"
    ? "325 mL Clear PET Honey Jar | FD-85 63-410 Cap"
    : p.slug === "91ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap"
    ? "91 mL Clear PET Honey Squeeze Bottle with Yellow Silicone Valve Flip-Top Cap"
    : p.slug === "220ml-clear-pet-honey-jar-gold-57mm-screw-lid"
    ? "220 mL Clear PET Honey Jar with Gold 57 mm Screw Lid"
    : p.slug === "498ml-clear-pet-honey-jar-black-perforated-screw-cap"
    ? "498 mL Clear PET Honey Jar with Black Perforated Screw Cap"
    : p.slug === "375ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap"
    ? "375 mL Clear PET Honey Squeeze Bottle with Orange Pointed-Nozzle Cap"
    : p.slug === "183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap"
    ? "183 mL Clear PET Honey Squeeze Bottle with Yellow Pointed-Nozzle Cap"
    : p.slug === "368ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap"
    ? "368 mL Clear PET Honey Squeeze Bottle with Orange Pointed-Nozzle Cap"
    : p.slug === "223ml-clear-pet-round-honey-jar-white-57-410-screw-lid"
    ? "223 mL Clear PET Round Honey Jar with White 57-410 Screw Lid"
    : p.slug === "306ml-semi-transparent-pp-honey-beverage-bottle-flip-top-spout-cap"
    ? "306 mL PP Honey & Beverage Bottle with Flip-Top Spout Cap"
    : p.slug === "78ml-clear-pet-mini-honey-jar-clamp-lid"
    ? "78 mL Clear PET Mini Honey Jar with Clamp Lid"
    : p.slug === "346ml-semi-transparent-pe-honey-squeeze-bottle-yellow-flip-top-cap"
    ? "346 mL PE Honey Squeeze Bottle with Yellow Flip-Top Cap"
    : p.slug === "247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap"
    ? "247 mL PET Inverted Honey Bottle with Gold Silicone Valve Cap"
    : p.slug === "183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap"
    ? "183 mL PET Honey Squeeze Bottle with Red Silicone Valve Flip-Top Cap"
    : p.slug === "357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap"
    ? "357 mL PET Honey Squeeze Bottle with Yellow Pointed-Nozzle Cap"
    : p.slug === "290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap"
    ? "290 mL PET Honey Squeeze Bottle with Yellow Pointed-Nozzle Cap"
    : p.slug === "952ml-clear-pet-honey-bottle-yellow-wide-dispensing-cap"
    ? "952 mL PET Honey Bottle with Yellow Wide Dispensing Cap"
    : p.slug === "730ml-clear-pet-inverted-honey-squeeze-bottle-white-silicone-valve-cap"
    ? "730 mL PET Inverted Honey Squeeze Bottle with White Silicone Valve Cap"
    : p.slug === "729ml-clear-pet-inverted-honey-squeeze-bottle-red-stand-up-flip-top-cap"
    ? "729 mL PET Inverted Honey Squeeze Bottle with Red Stand-Up Flip-Top Cap"
    : p.slug === "420ml-clear-pet-honey-squeeze-bottle-white-silicone-valve-flip-top-cap"
    ? "420 mL PET Honey Squeeze Bottle with White Silicone Valve Flip-Top Cap"
    : p.slug === "225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap"
    ? "225 mL PET Honey Squeeze Bottle with Dual-Colour Silicone Valve Cap"
    : p.slug === "250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap"
    ? "250 mL PET Honey Squeeze Bottle with Dual-Colour Silicone Valve Cap"
    : p.slug === "250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap"
    ? "250 mL PET Honey Bear Bottle with Yellow Flip-Top Cap"
    : p.slug === "45ml-pet-mini-honey-bear-bottle-yellow-screw-cap"
    ? "45 mL PET Mini Honey Bear Bottle with Yellow Screw Cap"
    : p.slug === "300ml-pet-honey-squeeze-bottle-white-nozzle-cap"
    ? "300 mL PET Honey Squeeze Bottle with White Nozzle Cap"
    : p.slug === "490ml-pet-honey-squeeze-bottle-flip-top-cap"
    ? "490 mL PET Honey Squeeze Bottle with Yellow Flip-Top Cap"
    : p.slug === "290ml-pet-honey-squeeze-bottle-silicone-valve-flip-top-cap"
    ? "290 mL PET Honey Squeeze Bottle with Silicone Valve Flip-Top Cap"
    : p.slug === "730ml-pet-honey-squeeze-bottle-flip-top-cap"
    ? "730 mL PET Honey Squeeze Bottle with Yellow Flip-Top Cap"
    : p.slug === "365ml-pet-honey-squeeze-bottle-flip-top-cap"
    ? "365 mL PET Honey Squeeze Bottle with Yellow Flip-Top Cap"
    : p.slug === "186ml-pet-honey-squeeze-bottle-flip-top-cap"
    ? "186 mL PET Honey Squeeze Bottle with Yellow Flip-Top Cap"
    : p.slug === "230ml-pet-honey-squeeze-bottle-flip-top-cap"
    ? "230 mL PET Honey Squeeze Bottle with Yellow Flip-Top Cap"
    : p.slug === "355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap"
    ? "355 mL PET Inverted Honey Bottle with Tamper-Evident Cap"
    : p.slug === "720ml-pet-inverted-honey-bottle-tamper-evident-cap"
    ? "720 mL PET Inverted Honey Bottle with Tamper-Evident Cap"
    : p.slug === "oval-inverted-honey-bottle"
    ? "360 mL PET Oval Inverted Honey Bottle with Stand-Up Cap"
    : p.slug === "250ml-pet-honey-bear-bottle-flip-top-cap"
    ? "250 mL PET Honey Bear Bottle with Flip-Top Cap"
    : p.slug === "180ml-pet-honey-squeeze-bottle-flip-top-cap"
    ? "180 mL PET Honey Squeeze Bottle with Flip-Top Cap"
    : p.slug === "360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap"
    ? "360 mL PET Inverted Honey Bottle with Stand-Up Cap"
    : p.slug === "320ml-pet-inverted-honey-squeeze-bottle-valve-cap"
    ? "320 mL PET Inverted Honey Bottle with Valve Cap"
    : p.slug === "720ml-ldpe-honey-squeeze-bottle-flip-top-cap"
    ? "720 mL LDPE Honey Squeeze Bottle with Flip-Top Cap"
    : p.slug === "160ml-pet-honey-bear-bottle-flip-top-cap"
    ? "160 mL PET Honey Bear Bottle with Flip-Top Cap"
    : p.slug === "360ml-pet-honey-squeeze-bottle-tamper-evident-cap"
    ? "360 mL PET Honey Squeeze Bottle with Tamper-Evident Cap"
    : p.slug === "180ml-pet-honey-jar-tamper-evident-cap"
    ? "180 mL PET Honey Jar with Tamper-Evident Cap"
    : p.slug === "250ml-pet-honey-squeeze-bottle"
    ? "250 mL PET Honey Squeeze Bottle with Silicone Cap"
    : p.title;
  const description =
    p.slug === "720ml-brown-pet-honey-bottle-orange-tamper-evident-flip-top-cap"
      ? "Source a 720 mL brown PET honey bottle with an orange tamper-evident flip-top cap for approximately 1 kg fills, samples and wholesale packaging orders."
      : p.slug === "360ml-clear-pet-inverted-honey-bottle-wide-yellow-flip-top-cap"
      ? "Source a 360 mL clear PET inverted honey bottle with a wide yellow flip-top cap for approximately 500 g fills, samples and wholesale packaging orders."
      : p.slug === "155ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap"
      ? "Source a 155 mL clear PET honey squeeze bottle with a yellow twist-open nozzle cap for approximately 220 g fills, samples and wholesale packaging orders."
      : p.slug === "285ml-clear-pet-inverted-honey-bottle-wide-yellow-stand-up-cap"
      ? "Source a 285 mL clear PET inverted honey bottle with a wide yellow stand-up cap for approximately 400 g fills, samples and wholesale packaging orders."
      : p.slug === "265ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap"
      ? "Source a 265 mL clear PET honey squeeze bottle with a yellow twist-open nozzle cap for approximately 375 g fills, samples and wholesale packaging orders."
      : p.slug === "240ml-clear-pet-upside-down-honey-bottle-wide-yellow-flip-top-cap"
      ? "Source a 240 mL clear PET upside-down honey bottle with a wide yellow stand-up flip-top cap for approximately 340 g fills, samples and wholesale orders."
      : p.slug === "640ml-clear-pet-honey-squeeze-bottle-orange-flip-top-cap"
      ? "Source a 640 mL clear PET honey squeeze bottle with orange flip-top cap for approximately 907 g or 32 oz fills, samples and worldwide wholesale orders."
      : p.slug === "320ml-clear-pet-honey-squeeze-bottle-green-flip-top-cap"
      ? "Source a 320 mL clear PET honey squeeze bottle with green flip-top cap for approximately 454 g or 16 oz fills, samples and worldwide wholesale orders."
      : p.slug === "270ml-clear-pet-inverted-honey-squeeze-bottle-black-stand-up-cap"
      ? "Source a 270 mL clear PET inverted honey bottle with black stand-up cap for approximately 374 g or 13.2 oz fills, samples and worldwide wholesale orders."
      : p.slug === "240ml-clear-pet-hot-honey-squeeze-bottle-black-nozzle-cap"
      ? "Source a 240 mL clear PET hot honey squeeze bottle with black nozzle cap for approximately 340 g or 12 oz fills, samples and worldwide wholesale orders."
      : p.slug === "240ml-clear-pet-inverted-honey-bottle-yellow-stand-up-cap"
      ? "Source a 240 mL clear PET inverted honey bottle with yellow stand-up cap for approximately 340 g or 12 oz honey fills, samples and worldwide wholesale orders."
      : p.slug === "240ml-clear-pet-honey-bear-bottle-black-flip-top-cap"
      ? "Source a 240 mL clear PET honey bear bottle with black flip-top cap for approximately 340 g or 12 oz honey fills, samples and wholesale orders worldwide."
      : p.slug === "3kg-natural-pe-honey-jug-handle-yellow-screw-cap"
      ? "Source a natural PE honey jug with integrated handle, 2200 mL water capacity, yellow PP screw cap and an approximately 3 kg honey fill for wholesale orders."
      : p.slug === "100ml-rounded-square-glass-honey-jar-black-lid"
      ? "Source the YGS-SPP0588 clear 100 mL rounded square glass honey jar with black screw lid for approximately 140 g honey fills, samples and wholesale orders."
      : p.slug === "100ml-square-glass-honey-jar-black-lid"
      ? "Source the YGS-SPP0587 clear 100 mL square glass jar with black screw lid for approximately 140 g honey fills, jam, preserves, gift packs and wholesale orders."
      : p.slug === "80ml-square-glass-honey-jar-black-lid"
      ? "Source the YGS-SPP0586 clear 80 mL square glass honey jar with black screw lid for approximately 110 g honey fills, small gift packs and wholesale orders."
      : p.slug === "180ml-hexagonal-glass-honey-jar-black-lid"
      ? "Source the YGS-SPP0585 clear 180 mL hexagonal glass honey jar with black screw lid for approximately 250 g honey fills and wholesale orders."
      : p.slug === "100ml-hexagonal-glass-honey-jar-black-lid"
      ? "Source the YGS-SPP0584 clear 100 mL hexagonal glass honey jar with black screw lid for approximately 140 g honey fills and wholesale orders."
      : p.slug === "85ml-hexagonal-glass-honey-jar-black-lid"
      ? "Source the YGS-SPP0583 clear 85 mL hexagonal glass honey jar with black screw lid for approximately 120 g honey fills, samples and wholesale orders."
      : p.slug === "glass-beehive-honey-jars-black-lids"
      ? "Source glass beehive honey jars in four current capacities with black screw lids. Custom capacities, sealing, labels and export packing are also available."
      : p.slug === "112mm-ivory-abs-honeycomb-box-clear-ps-snap-on-lid"
      ? "Wholesale H-07 ivory ABS honeycomb box with clear PS snap-on lid, 112 mm square format, 340 g content reference and 240-piece case pack."
      : p.slug === "148ml-clear-pet-inverted-honey-squeeze-bottle-white-38mm-flip-top-stand-up-cap"
      ? "Review restricted YGS-SPP2859: a 148 mL clear inverted PET honey squeeze bottle with white 38 mm flip-top cap and 160 mL brimful capacity."
      : p.slug === "168ml-clear-pet-inverted-honey-bear-bottle-yellow-37-400-flip-top-cap"
      ? "Review restricted YGS-SPP2849: a 168 mL clear inverted PET honey bear bottle with yellow 37-400 flip-top cap and 180 mL brimful capacity."
      : p.slug === "245ml-clear-pet-honey-bottle-orange-flip-top-dispensing-cap"
      ? "Review YGS-SPP2644: a 245 mL clear PET honey bottle with orange flip-top dispensing cap, 260 mL brimful capacity and private-mould status."
      : p.slug === "190ml-clear-pet-honey-bottle-yellow-36-5-400-silicone-valve-flip-top-cap"
      ? "Review YGS-SPP2618: a 190 mL clear PET honey bottle shown with a yellow 36.5-400 silicone-valve flip-top cap and 200 mL brimful capacity."
      : p.slug === "420ml-clear-pet-pig-shaped-honey-bottle-natural-38mm-tamper-evident-cap"
      ? "Review restricted YGS-SPP2593: a 420 mL clear pig-shaped PET honey bottle with natural 38 mm tamper-evident cap and 434 mL brimful capacity."
      : p.slug === "270ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP2390 270 mL clear ribbed PET honey squeeze bottle with yellow 37-400 flip-top cap and 285 mL brimful capacity."
      : p.slug === "235ml-clear-pet-honey-bear-bottle-yellow-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP2286 235 mL clear PET honey bear bottle with yellow 37-400 flip-top cap and 250 mL brimful capacity."
      : p.slug === "183ml-clear-pet-honey-jar-white-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP1988 183 mL clear PET honey jar with white 37-400 flip-top cap, liner options and 196 mL brimful capacity."
      : p.slug === "360ml-brown-pet-honey-jar-black-63mm-tamper-evident-cap"
      ? "Wholesale YGS-SPP1968-Z 360 mL brown PET honey jar with black 63 mm tamper-evident cap, liner options and 400 mL brimful capacity."
      : p.slug === "195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap"
      ? "Wholesale YGS-SPP1967 195 mL black PET honey jar with black 57 mm tamper-evident cap, liner options and 225 mL brimful capacity."
      : p.slug === "500ml-clear-pet-honey-bottle-clear-tamper-evident-spout-cap"
      ? "Wholesale YGS-SPP1794 500 mL clear PET honey bottle with tamper-evident spout cap, protective cover, sealing ring and 514 mL brimful capacity."
      : p.slug === "320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP1658 320 mL clear PET ribbed honey squeeze bottle with yellow flip-top cap, 334.6 mL brimful capacity and liner options."
      : p.slug === "356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP1640 356 mL clear PET ribbed honey squeeze bottle with yellow 37-400 flip-top cap, 371 mL brimful capacity and liner options."
      : p.slug === "369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP1612 369 mL clear PET ribbed honey squeeze bottle with yellow 37-400 flip-top cap, 381 mL brimful capacity and liner options."
      : p.slug === "175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP1477 175 mL clear PET ribbed honey squeeze bottle with yellow 37-400 flip-top cap, 190 mL brimful capacity and liner options."
      : p.slug === "225ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap"
      ? "Wholesale YGS-SPP1229 225 mL clear PET inverted honey squeeze bottle with deep-gold silicone-valve stand-up cap and 230 mL brimful capacity."
      : p.slug === "283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP0833 283 mL clear PET honey squeeze bottle with white 37-400 hinged flip-top cap, 297 mL brimful capacity and liner options."
      : p.slug === "356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap"
      ? "Wholesale YGS-SPP0832 356 mL clear PET inverted honey squeeze bottle with white 37-400 stand-up flip-top cap, 369 mL brimful capacity and liner options."
      : p.slug === "353ml-clear-pet-honey-jar-brown-two-piece-protective-cap"
      ? "Wholesale YGS-SPP0010 353 mL clear PET honey jar with brown two-piece protective cap, semi-transparent outer cover, 394 mL brimful capacity and liner options."
      : p.slug === "257ml-clear-pet-honey-squeeze-bottle-black-38-400-flip-top-cap"
      ? "Wholesale GF-030 257 mL clear PET honey squeeze bottle with black 38-400 flip-top cap, 270 mL brimful capacity, liner option and custom decoration."
      : p.slug === "264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap"
      ? "Wholesale GF-025 264 mL clear PET honey squeeze bottle with yellow 31-400 silicone-valve flip-top cap, 269 mL brimful capacity and custom decoration."
      : p.slug === "354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap"
      ? "Wholesale G-32 354 mL clear PET inverted honey squeeze bottle with a wide yellow stand-up flip-top cap, 364 mL brimful capacity and custom decoration."
      : p.slug === "170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap"
      ? "Wholesale FD-99Z 170 mL brown PET honey jar with black GZ-89 tamper-evident cap, 57 mm neck, 215 mL brimful capacity, liner options and custom packaging."
      : p.slug === "170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap"
      ? "Wholesale FD-99 170 mL clear PET honey jar with black GZ-89 tamper-evident cap, 57 mm neck, 215 mL brimful capacity and liner options for bulk orders."
      : p.slug === "750ml-clear-pet-honey-jar-white-82mm-tamper-evident-cap"
      ? "Wholesale FD-98 750 mL clear PET honey jar with white PE GZ-85 tamper-evident cap, 82 mm neck, 835 mL brimful capacity and foamed-foil liner for bulk orders."
      : p.slug === "325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap"
      ? "Wholesale FD-85 325 mL clear PET honey jar with white PE GZ-90 tamper-evident cap, 63-410 finish, 378 mL brimful capacity and selectable liner routes."
      : p.slug === "91ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap"
      ? "Wholesale F-003 91 mL clear PET honey squeeze bottle with protected yellow silicone valve flip-top cap, 32 mm finish and 97 mL brimful capacity."
      : p.slug === "220ml-clear-pet-honey-jar-gold-57mm-screw-lid"
      ? "Wholesale AD-4 220 mL clear PET honey jar with gold PP GZ-75 screw lid, 57 mm finish, 255 mL brimful capacity and selectable liner routes."
      : p.slug === "498ml-clear-pet-honey-jar-black-perforated-screw-cap"
      ? "Restricted AD-10 498 mL clear PET honey jar with barrel profile, black perforated PP screw cap and 63 mm finish reference. Authorisation required."
      : p.slug === "375ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap"
      ? "Wholesale A54 375 mL clear PET honey squeeze bottle with orange PP pointed-nozzle cap, 41-410 neck, foamed foil liner route and export carton specifications."
      : p.slug === "183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap"
      ? "Wholesale A52 183 mL clear PET honey squeeze bottle with yellow PP pointed-nozzle cap, 33 mm neck reference, selectable liner routes and export carton specifications."
      : p.slug === "368ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap"
      ? "Wholesale A51 368 mL clear PET honey squeeze bottle with orange PP pointed-nozzle cap, 41-410 neck, foamed foil liner route and export carton specifications."
      : p.slug === "223ml-clear-pet-round-honey-jar-white-57-410-screw-lid"
      ? "Wholesale A42-1 223 mL clear PET round honey jar with white PP 57-410 ribbed screw lid, selectable liner routes and export carton specifications."
      : p.slug === "306ml-semi-transparent-pp-honey-beverage-bottle-flip-top-spout-cap"
      ? "Wholesale YGS-SPP1712 306 mL semi-transparent PP honey and beverage bottle with hinged flip-top spout cap, 38 mm finish reference and export carton specifications."
      : p.slug === "78ml-clear-pet-mini-honey-jar-clamp-lid"
      ? "Wholesale YGS-SPP1642 78 mL clear PET mini honey jar with transparent swing-top clamp lid, metal wire bail, 45 mm finish reference and export carton specifications."
      : p.slug === "346ml-semi-transparent-pe-honey-squeeze-bottle-yellow-flip-top-cap"
      ? "Wholesale YGS-SPP1468 346 mL semi-transparent PE honey squeeze bottle with yellow PP flip-top cap, 31-400 neck and export carton specifications."
      : p.slug === "247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap"
      ? "Wholesale YGS-SPP1230 247 mL clear PET inverted honey squeeze bottle with deep-gold stand-up cap, silicone valve and 28 mm finish reference."
      : p.slug === "183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap"
      ? "Wholesale A72 183 mL clear PET honey squeeze bottle with red flip-top cap, optional silicone valve, 42-400 neck and selectable liner routes."
      : p.slug === "357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap"
      ? "Wholesale A53 357 mL clear PET honey squeeze bottle with yellow pointed-nozzle cap, 38 mm finish and selectable sealing routes."
      : p.slug === "290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap"
      ? "Wholesale A26 290 mL clear PET honey squeeze bottle with yellow GZ-43 pointed-nozzle cap, transparent overcap and selectable liner routes."
      : p.slug === "952ml-clear-pet-honey-bottle-yellow-wide-dispensing-cap"
      ? "Restricted KH-2 952 mL clear PET honey bottle with yellow wide dispensing cap; confirm authorised supply or open-sale alternatives."
      : p.slug === "730ml-clear-pet-inverted-honey-squeeze-bottle-white-silicone-valve-cap"
      ? "Restricted G-113 730 mL clear PET inverted honey squeeze bottle with white silicone valve cap; confirm authorised supply or open-sale alternatives."
      : p.slug === "729ml-clear-pet-inverted-honey-squeeze-bottle-red-stand-up-flip-top-cap"
      ? "Restricted G-107 729 mL clear PET inverted honey squeeze bottle with red stand-up flip-top cap; confirm authorised supply or open-sale alternatives."
      : p.slug === "420ml-clear-pet-honey-squeeze-bottle-white-silicone-valve-flip-top-cap"
      ? "Restricted YGS-SPP2848 420 mL clear PET honey squeeze bottle with white T3 silicone valve flip-top cap and induction liner; confirm authorised supply or alternatives."
      : p.slug === "225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap"
      ? "Wholesale YGS-SPP2827 225 mL clear PET honey squeeze bottle with dual-colour silicone valve cap, 38-400 neck, approx. 300 g honey fill and export packing."
      : p.slug === "250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap"
      ? "Wholesale YGS-SPP2279 250 mL clear PET honey squeeze bottle with transparent dual-colour silicone valve cap, 38-400 neck, approx. 350 g honey fill and export packing."
      : p.slug === "250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap"
      ? "Wholesale YGS-SPP2051 250 mL clear PET honey bear bottle with yellow flip-top cap, 38-400 neck, induction liner, approx. 350 g honey fill and export packing."
      : p.slug === "45ml-pet-mini-honey-bear-bottle-yellow-screw-cap"
      ? "Wholesale YGS-SPP1651 45 mL clear PET mini honey bear bottle with yellow screw cap, 24-410 reference finish, approx. 60 g honey fill and export packing."
      : p.slug === "300ml-pet-honey-squeeze-bottle-white-nozzle-cap"
      ? "Wholesale YGS-SPP0819 300 mL clear PET honey squeeze bottle with white covered nozzle cap, 38-400 finish, approx. 420 g reference fill and export packing."
      : p.slug === "490ml-pet-honey-squeeze-bottle-flip-top-cap"
      ? "Wholesale YGS-SPP0519 490 mL clear PET honey squeeze bottle with yellow flip-top cap, 38-400 neck, induction liner, approx. 700 g reference fill and export packing."
      : p.slug === "290ml-pet-honey-squeeze-bottle-silicone-valve-flip-top-cap"
      ? "Wholesale GF-037 290 mL clear PET honey squeeze bottle with white flip-top cap, T3 silicone valve, approx. 400 g honey reference fill and export packing."
      : p.slug === "730ml-pet-honey-squeeze-bottle-flip-top-cap"
      ? "Wholesale 730 mL clear PET honey squeeze bottle with yellow flip-top cap, 37-400 neck, induction liner, approx. 1 kg honey reference fill and export packing."
      : p.slug === "365ml-pet-honey-squeeze-bottle-flip-top-cap"
      ? "Wholesale 365 mL clear PET honey squeeze bottle with yellow flip-top cap, 37-400 neck, induction liner, approx. 500 g honey reference fill and export packing."
      : p.slug === "186ml-pet-honey-squeeze-bottle-flip-top-cap"
      ? "Wholesale 186 mL clear PET honey squeeze bottle with yellow flip-top cap, 37-400 neck, induction liner, approx. 260 g honey reference fill and export packing."
      : p.slug === "230ml-pet-honey-squeeze-bottle-flip-top-cap"
      ? "Wholesale 230 mL clear PET honey squeeze bottle with yellow flip-top cap, 37-400 neck, induction liner, approx. 320 g honey reference fill and export packing."
      : p.slug === "355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap"
      ? "Restricted G-35 355 mL clear PET inverted honey bottle with yellow stand-up tamper-evident cap, approx. 500 g reference fill and export packing data."
      : p.slug === "720ml-pet-inverted-honey-bottle-tamper-evident-cap"
      ? "Restricted G-112 720 mL clear PET inverted honey bottle with orange stand-up tamper-evident cap, approx. 1 kg honey fill and export packing data."
      : p.slug === "oval-inverted-honey-bottle"
      ? "Wholesale G-12 360 mL clear PET oval inverted honey bottle with yellow stand-up cap, approx. 500 g honey fill, custom decoration and export packing."
      : p.slug === "250ml-pet-honey-bear-bottle-flip-top-cap"
      ? "Wholesale 250 mL clear PET honey bear bottle with a yellow flip-top cap, 37-400 neck, induction liner, custom decoration and export packing."
      : p.slug === "180ml-pet-honey-squeeze-bottle-flip-top-cap"
      ? "Wholesale 180 mL clear PET honey squeeze bottle with a yellow flip-top cap, 37-400 neck, induction liner, custom decoration and export packing."
      : p.slug === "360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap"
      ? "Review the restricted G-105 360 mL clear PET inverted honey bottle with yellow stand-up cap, approximate 500 g honey fill and export packing data."
      : p.slug === "320ml-pet-inverted-honey-squeeze-bottle-valve-cap"
      ? "Wholesale 320 mL clear PET inverted honey squeeze bottle with a black stand-up silicone valve cap, 28-400 neck, custom decoration and export packing."
      : p.slug === "720ml-ldpe-honey-squeeze-bottle-flip-top-cap"
      ? "Review the 720 mL natural LDPE honey squeeze bottle with a 37-400 neck, yellow flip-top cap, hot-fill reference data and restricted private-mould availability."
      : p.slug === "160ml-pet-honey-bear-bottle-flip-top-cap"
      ? "Wholesale 160 mL clear PET honey bear bottle with a yellow flip-top cap, 37-400 neck, induction liner, custom decoration and export packing."
      : p.slug === "aluminum-screw-caps-for-honey-jars"
      ? "Review lightweight aluminum screw caps for threaded PET honey jars, including complete finish matching, liner selection, torque, dent and surface-protection checks."
      : p.slug === "metal-twist-off-honey-jar-lids"
      ? "Review tinplate twist-off lids for glass honey jars, including complete lug-finish matching, food-contact sealing compound, filling-process and leakage checks."
      : p.slug === "plastic-screw-caps-for-honey-jars"
      ? "Review ribbed PP screw caps for wide-mouth PET honey jars, including complete neck-finish matching, liner or seal selection, torque and filled-pack leakage checks."
      : p.slug === "inverted-honey-bottle-valve-caps"
      ? "Review wide-base PP valve caps for inverted PET honey bottles, including bottle-specific fit, optional silicone valve selection, cap-down leakage and flow testing."
      : p.slug === "pointed-nozzle-honey-caps"
      ? "Review PP pointed nozzle caps for controlled honey dispensing, including bottle-specific fit, tapered outlet selection, closing-tip checks, custom colors and protective packing."
      : p.slug === "flip-top-honey-bottle-caps"
      ? "Review PP flip-top caps for compatible upright PET honey squeeze bottles, including selected 28-400 and 38-400 finish routes, outlet selection, fit checks and custom color planning."
      : p.slug === "oval-honey-bottles"
      ? "Compare G-20 and G-21 oval PET honey bottles in 350 ml and 360 ml sizes for approximately 480 g and 500 g fills, with reviewed dimensions, PP cap routes and carton data."
      : p.slug === "honey-bottle-360ml"
      ? "Review the A54 360 ml clear PET honey bottle for approximately 500 g honey packs, including verified dimensions, PP closure matching, label planning and production checks."
      : p.slug === "250ml-pet-honey-squeeze-bottle"
      ? "Wholesale 250 ml clear PET honey squeeze bottle with a matched silicone dispensing cap, 41-400 neck, induction liner, custom decoration and export packing."
      : p.slug === "360ml-pet-honey-squeeze-bottle-tamper-evident-cap"
      ? "Wholesale 360 mL clear PET honey squeeze bottle with a 38-410 neck, 37 mm double-wall tamper-evident cap, induction liner, custom decoration and export packing."
      : p.slug === "180ml-pet-honey-jar-tamper-evident-cap"
      ? "Wholesale 180 mL clear PET honey jar for approximately 250 g honey, with a wide-mouth tamper-evident cap, 57 mm liner options, custom decoration and export packing."
      : p.slug === "mini-glass-honey-jar-shapes"
      ? "Compare three mini glass honey jar models in 80 and 100 ml sizes for approximately 110 g and 140 g fills, with verified dimensions, matched tin-lid routes and packing data."
      : p.slug === "round-pet-honey-jars"
      ? "Compare four round PET honey jar models in 360–725 ml sizes for approximately 500 g, 525 g and 1 kg fills, with verified dimensions, PP cap routes and carton data."
      : p.slug === "aluminium-cap-pet-honey-jars"
      ? "Compare four PET honey jar models in 360 and 730 ml sizes with aluminum-cap options, verified dimensions, carton data and model-specific liner or seal confirmation."
      : p.slug === "screw-cap-pet-honey-jars"
      ? "Compare seven screw-cap PET honey jar models in 348–730 ml sizes for approximately 480 g, 500 g and 1 kg fills, with verified dimensions and carton data."
      : p.slug === "wide-mouth-pet-honey-jar-shapes"
      ? "Compare AD-1, AD-2 and AD-9 wide-mouth PET honey jars in 220–370 ml sizes, with verified dimensions, 57-400 or 63-400 necks and matched PP or PE caps."
      : p.slug === "mini-pet-honey-nozzle-bottles"
        ? "Compare A30 and YGS-HZP3024 mini PET honey nozzle bottles in 125 ml and 60 ml sizes, with verified dimensions, pointed PP caps and reference honey fills."
        : p.slug === "honey-bear-bottle-175ml"
          ? "Review the G-02 175 ml PET honey bear bottle with 227 g reference fill, 38-400 neck, aluminum cap option, dimensions, MOQ and carton data."
          : p.slug === "ribbed-wide-mouth-pet-honey-jars"
            ? "Compare six ribbed wide-mouth PET honey jar models in 360–850 ml sizes, with 500 g–1.25 kg reference fills, neck routes and matched PP closures."
            : p.slug === "flat-pet-honey-bottles"
              ? "Compare five flat-profile PET honey bottles in 150–500 ml sizes, with verified dimensions, neck routes, reference honey fills and carton packing data."
              : p.slug === "tall-pet-honey-bottles"
                ? "Compare eight tall PET honey bottles in 90–500 ml sizes, with verified dimensions, neck routes, reference honey fills and carton packing data."
                : p.slug === "pointed-cap-honey-bottles"
                  ? "Compare seven pointed-cap PET honey bottles in 200–720 ml sizes, with verified model dimensions, neck finishes, reference honey fills and order data."
                  : p.slug === "pet-honey-bear-bottle-options"
                    ? "Compare five PET honey bear bottle models in 60–360 ml sizes, with verified neck finishes, matched PP caps, reference honey fills and carton packing data."
                    : p.slug === "ribbed-pet-honey-bottles"
                      ? "Compare nine ribbed PET honey bottle models in 70–740 ml sizes, with verified dimensions, neck finishes, matched PP caps and carton packing data."
                      : p.slug === "compact-inverted-honey-bottles"
                        ? "Compare eight compact inverted PET honey bottle models in 250–380 ml sizes, with cap-down closures, verified dimensions and carton packing data."
                        : p.slug === "oval-inverted-honey-bottle"
                          ? "Wholesale G-12 360 mL clear PET oval inverted honey bottle with yellow stand-up cap, approximate 500 g honey fill and export packing data."
                          : p.slug === "honey-jars-with-handles"
                            ? "Compare seven PET honey jars with carry handles in 500–2,200 ml sizes, with verified dimensions, matched PP closures and carton data."
                            : p.slug === "square-pet-honey-jars"
                              ? "Compare FD-85 and FD-100 square PET honey jars in 360 and 440 ml sizes, with 61-400 necks, matched PP caps, label panels and carton packing data."
                              : p.slug === "small-wide-mouth-honey-jars"
                                ? "Compare seven small wide-mouth PET honey jar models in 180–200 ml sizes, with 250–280 g reference fills, matched PP or PE caps and carton packing data."
                                : `${p.description} Request samples and a wholesale quote.`;
  return meta(title, description, `/products/${p.slug}/`, p.image);
}
export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = products.find((p) => p.slug === params.slug);
  if (!p) notFound();
  const single = p.variants.length === 1,
    copy = productCopy[p.slug],
    first = p.variants[0],
    isClosure = p.categories.includes("closures"),
    isWideMouthJarShapes = p.slug === "wide-mouth-pet-honey-jar-shapes",
    isRoundPetJarSeries = p.slug === "round-pet-honey-jars",
    isMiniGlassJarShapes = p.slug === "mini-glass-honey-jar-shapes",
    isPetHoneyBottle360 = p.slug === "honey-bottle-360ml",
    isPetHoneySqueezeBottle250 = p.slug === "250ml-pet-honey-squeeze-bottle",
    isPetHoneySqueezeBottle360 = p.slug === "360ml-pet-honey-squeeze-bottle-tamper-evident-cap",
    isPetHoneyJar180 = p.slug === "180ml-pet-honey-jar-tamper-evident-cap",
    isPetHoneyBearBottle160 = p.slug === "160ml-pet-honey-bear-bottle-flip-top-cap",
    isLdpeHoneySqueezeBottle720 = p.slug === "720ml-ldpe-honey-squeeze-bottle-flip-top-cap",
    isPetInvertedHoneyBottle320 = p.slug === "320ml-pet-inverted-honey-squeeze-bottle-valve-cap",
    isPetInvertedHoneyBottle360 = p.slug === "360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap",
    isPetHoneySqueezeBottle180 = p.slug === "180ml-pet-honey-squeeze-bottle-flip-top-cap",
    isPetHoneySqueezeBottle250FlipTop = p.slug === "250ml-pet-honey-bear-bottle-flip-top-cap",
    isPetInvertedHoneyBottle720 = p.slug === "720ml-pet-inverted-honey-bottle-tamper-evident-cap",
    isPetInvertedHoneyBottle355 = p.slug === "355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap",
    isPetHoneySqueezeBottle230 = p.slug === "230ml-pet-honey-squeeze-bottle-flip-top-cap",
    isPetHoneySqueezeBottle186 = p.slug === "186ml-pet-honey-squeeze-bottle-flip-top-cap",
    isPetHoneySqueezeBottle365 = p.slug === "365ml-pet-honey-squeeze-bottle-flip-top-cap",
    isPetHoneySqueezeBottle730 = p.slug === "730ml-pet-honey-squeeze-bottle-flip-top-cap",
    isPetHoneySqueezeBottle290 = p.slug === "290ml-pet-honey-squeeze-bottle-silicone-valve-flip-top-cap",
    isPetHoneySqueezeBottle490 = p.slug === "490ml-pet-honey-squeeze-bottle-flip-top-cap",
    isPetHoneySqueezeBottle300Nozzle = p.slug === "300ml-pet-honey-squeeze-bottle-white-nozzle-cap",
    isMiniPetHoneyBearBottle45 = p.slug === "45ml-pet-mini-honey-bear-bottle-yellow-screw-cap",
    isPetHoneyBearBottle250Spp2051 = p.slug === "250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap",
    isPetHoneySqueezeBottle250Valve = p.slug === "250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap",
    isPetHoneySqueezeBottle225Valve = p.slug === "225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap",
    isPetInvertedHoneyBottle240YellowStandUp = p.slug === "240ml-clear-pet-inverted-honey-bottle-yellow-stand-up-cap",
    isPetHoneyBearBottle240BlackFlipTop = p.slug === "240ml-clear-pet-honey-bear-bottle-black-flip-top-cap",
    isPetHotHoneyBottle240BlackNozzle = p.slug === "240ml-clear-pet-hot-honey-squeeze-bottle-black-nozzle-cap",
    isPetInvertedHoneyBottle270BlackStandUp = p.slug === "270ml-clear-pet-inverted-honey-squeeze-bottle-black-stand-up-cap",
    isBrownPetHoneyBottle720OrangeTamperEvident = p.slug === "720ml-brown-pet-honey-bottle-orange-tamper-evident-flip-top-cap",
    isPetInvertedHoneyBottle360WideYellowFlipTop = p.slug === "360ml-clear-pet-inverted-honey-bottle-wide-yellow-flip-top-cap",
    isPetHoneySqueezeBottle155YellowTwistNozzle = p.slug === "155ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap",
    isPetInvertedHoneyBottle285WideYellowCap = p.slug === "285ml-clear-pet-inverted-honey-bottle-wide-yellow-stand-up-cap",
    isPetHoneySqueezeBottle265YellowTwistNozzle = p.slug === "265ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap",
    isPetUpsideDownHoneyBottle240WideYellowCap = p.slug === "240ml-clear-pet-upside-down-honey-bottle-wide-yellow-flip-top-cap" || isBrownPetHoneyBottle720OrangeTamperEvident || isPetInvertedHoneyBottle360WideYellowFlipTop || isPetHoneySqueezeBottle155YellowTwistNozzle || isPetInvertedHoneyBottle285WideYellowCap || isPetHoneySqueezeBottle265YellowTwistNozzle,
    isPetHoneySqueezeBottle640OrangeFlipTop = p.slug === "640ml-clear-pet-honey-squeeze-bottle-orange-flip-top-cap",
    isPetHoneySqueezeBottle320GreenFlipTop = p.slug === "320ml-clear-pet-honey-squeeze-bottle-green-flip-top-cap",
    isPeHoneyJug3kg = p.slug === "3kg-natural-pe-honey-jug-handle-yellow-screw-cap",
    isRoundedSquareGlassHoneyJar100 = p.slug === "100ml-rounded-square-glass-honey-jar-black-lid",
    isSquareGlassHoneyJar100 = p.slug === "100ml-square-glass-honey-jar-black-lid",
    isSquareGlassHoneyJar80 = p.slug === "80ml-square-glass-honey-jar-black-lid",
    isHexagonalGlassHoneyJar180 = p.slug === "180ml-hexagonal-glass-honey-jar-black-lid",
    isHexagonalGlassHoneyJar100 = p.slug === "100ml-hexagonal-glass-honey-jar-black-lid",
    isHexagonalGlassHoneyJar85 = p.slug === "85ml-hexagonal-glass-honey-jar-black-lid",
    isGlassBeehiveJarRange = p.slug === "glass-beehive-honey-jars-black-lids",
    isAbsHoneycombBox112 = p.slug === "112mm-ivory-abs-honeycomb-box-clear-ps-snap-on-lid",
    isPetInvertedHoneyBottle148Restricted = p.slug === "148ml-clear-pet-inverted-honey-squeeze-bottle-white-38mm-flip-top-stand-up-cap",
    isPetInvertedHoneyBearBottle168Restricted = p.slug === "168ml-clear-pet-inverted-honey-bear-bottle-yellow-37-400-flip-top-cap",
    isPetHoneyBottle245OrangeFlipTop = p.slug === "245ml-clear-pet-honey-bottle-orange-flip-top-dispensing-cap",
    isPetHoneyBottle190YellowValve = p.slug === "190ml-clear-pet-honey-bottle-yellow-36-5-400-silicone-valve-flip-top-cap",
    isPetPigHoneyBottle420Restricted = p.slug === "420ml-clear-pet-pig-shaped-honey-bottle-natural-38mm-tamper-evident-cap",
    isPetHoneySqueezeBottle420Restricted = p.slug === "420ml-clear-pet-honey-squeeze-bottle-white-silicone-valve-flip-top-cap" || p.slug === "420ml-clear-pet-pig-shaped-honey-bottle-natural-38mm-tamper-evident-cap" || p.slug === "168ml-clear-pet-inverted-honey-bear-bottle-yellow-37-400-flip-top-cap" || p.slug === "148ml-clear-pet-inverted-honey-squeeze-bottle-white-38mm-flip-top-stand-up-cap",
    isPetInvertedHoneyBottle729Restricted = p.slug === "729ml-clear-pet-inverted-honey-squeeze-bottle-red-stand-up-flip-top-cap",
    isPetInvertedHoneyBottle730ValveRestricted = p.slug === "730ml-clear-pet-inverted-honey-squeeze-bottle-white-silicone-valve-cap",
    isPetHoneyBottle952Restricted = p.slug === "952ml-clear-pet-honey-bottle-yellow-wide-dispensing-cap",
    isPetHoneySqueezeBottle290PointedNozzle = p.slug === "290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap",
    isPetHoneySqueezeBottle357PointedNozzle = p.slug === "357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap",
    isPetHoneySqueezeBottle183RedValve = p.slug === "183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap",
    isPetInvertedHoneyBottle247GoldValve = p.slug === "247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap",
    isPeHoneySqueezeBottle346YellowFlipTop = p.slug === "346ml-semi-transparent-pe-honey-squeeze-bottle-yellow-flip-top-cap",
    isPetMiniHoneyJar78ClampLid = p.slug === "78ml-clear-pet-mini-honey-jar-clamp-lid",
    isPpHoneyBeverageBottle306FlipTopSpout = p.slug === "306ml-semi-transparent-pp-honey-beverage-bottle-flip-top-spout-cap",
    isPetRoundHoneyJar223WhiteScrewLid = p.slug === "223ml-clear-pet-round-honey-jar-white-57-410-screw-lid",
    isPetHoneySqueezeBottle368OrangeNozzle = p.slug === "368ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap",
    isPetHoneySqueezeBottle183YellowNozzle = p.slug === "183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap",
    isPetHoneySqueezeBottle375OrangeNozzle = p.slug === "375ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap",
    isPetHoneyJar498BlackPerforatedCapRestricted = p.slug === "498ml-clear-pet-honey-jar-black-perforated-screw-cap",
    isPetHoneyJar220GoldScrewLid = p.slug === "220ml-clear-pet-honey-jar-gold-57mm-screw-lid",
    isPetHoneySqueezeBottle91YellowValve = p.slug === "91ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap",
    isPetHoneyJar325WhiteTamperEvidentCap = p.slug === "325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap",
    isPetHoneyJar750WhiteTamperEvidentCap = p.slug === "750ml-clear-pet-honey-jar-white-82mm-tamper-evident-cap",
    isPetHoneyJar170BlackTamperEvidentCap = p.slug === "170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap",
    isPetHoneyJar170BrownBlackTamperEvidentCap = p.slug === "170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap",
    isPetInvertedHoneyBottle354YellowStandUpCap = p.slug === "354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap",
    isPetHoneySqueezeBottle264YellowSiliconeValve = p.slug === "264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap",
    isPetHoneySqueezeBottle257BlackFlipTop = p.slug === "257ml-clear-pet-honey-squeeze-bottle-black-38-400-flip-top-cap",
    isPetHoneyJar353BrownTwoPieceCap = p.slug === "353ml-clear-pet-honey-jar-brown-two-piece-protective-cap",
    isPetInvertedHoneyBottle356WhiteFlipTop = p.slug === "356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap",
    isPetHoneySqueezeBottle283WhiteFlipTop = p.slug === "283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap",
    isPetInvertedHoneyBottle225GoldValve = p.slug === "225ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap",
    isPetHoneySqueezeBottle175YellowFlipTop = p.slug === "175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap",
    isPetHoneySqueezeBottle369YellowFlipTop = p.slug === "369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap",
    isPetHoneySqueezeBottle356YellowFlipTop = p.slug === "356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap",
    isPetHoneySqueezeBottle320YellowFlipTop = p.slug === "320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap",
    isPetHoneyJar195BlackTamperEvidentCap = p.slug === "195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap",
    isPetHoneyJar360BrownBlackTamperEvidentCap = p.slug === "360ml-brown-pet-honey-jar-black-63mm-tamper-evident-cap",
    isPetHoneyJar183WhiteFlipTop = p.slug === "183ml-clear-pet-honey-jar-white-37-400-flip-top-cap",
    isPetHoneyBearBottle235YellowFlipTop = p.slug === "235ml-clear-pet-honey-bear-bottle-yellow-37-400-flip-top-cap",
    isPetHoneySqueezeBottle270YellowFlipTop = p.slug === "270ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap",
    isPetHoneyBottle500TamperEvidentSpout = p.slug === "500ml-clear-pet-honey-bottle-clear-tamper-evident-spout-cap",
    isOvalPetBottleSeries = p.slug === "oval-honey-bottles",
    isFlipTopCapSeries = p.slug === "flip-top-honey-bottle-caps",
    isPointedNozzleCapSeries = p.slug === "pointed-nozzle-honey-caps",
    isInvertedValveCapSeries = p.slug === "inverted-honey-bottle-valve-caps",
    isPlasticScrewCapSeries = p.slug === "plastic-screw-caps-for-honey-jars",
    isMetalTwistOffLidSeries = p.slug === "metal-twist-off-honey-jar-lids",
    isAluminumScrewCapSeries = p.slug === "aluminum-screw-caps-for-honey-jars",
    isAluminiumCapPetJarSeries = p.slug === "aluminium-cap-pet-honey-jars",
    isScrewCapPetJarSeries = p.slug === "screw-cap-pet-honey-jars",
    isMiniPetNozzleSeries = p.slug === "mini-pet-honey-nozzle-bottles",
    isBear175 = p.slug === "honey-bear-bottle-175ml",
    isBear320 = p.slug === "pet-honey-bear-bottle-320ml",
    isBear250 = p.slug === "pet-honey-bear-bottle-250ml",
    isBearOptions = p.slug === "pet-honey-bear-bottle-options",
    isPointedCapSeries = p.slug === "pointed-cap-honey-bottles",
    isTallPetSeries = p.slug === "tall-pet-honey-bottles",
    isFlatProfileSeries = p.slug === "flat-pet-honey-bottles",
    isRibbedWideMouthJarSeries = p.slug === "ribbed-wide-mouth-pet-honey-jars",
    isRibbed180 = p.slug === "ribbed-honey-squeeze-bottle-180ml",
    isHexagon360 = p.slug === "hexagon-honey-squeeze-bottle-360ml",
    isWideMouth370 = p.slug === "wide-mouth-pet-honey-jar-370ml",
    isMiniGlass25 = p.slug === "mini-glass-honey-jar-25ml",
    isHexagonGlassSeries = p.slug === "hexagon-glass-honey-jars",
    isBeehiveGlassSeries = p.slug === "ribbed-glass-honey-jars",
    isCylindricalNozzleSeries = p.slug === "cylindrical-honey-nozzle-bottles",
    isRibbedPetSeries = p.slug === "ribbed-pet-honey-bottles",
    isCompactInvertedSeries = p.slug === "compact-inverted-honey-bottles",
    isOvalInverted360 = p.slug === "oval-inverted-honey-bottle",
    isHandledJarSeries = p.slug === "honey-jars-with-handles",
    isSquarePetJarSeries = p.slug === "square-pet-honey-jars",
    isSmallWideMouthJarSeries = p.slug === "small-wide-mouth-honey-jars",
    isLatestProductTemplate = isPetInvertedHoneyBottle148Restricted || isPetHoneyBottle245OrangeFlipTop || isPetHoneyBottle190YellowValve || isPetHoneySqueezeBottle270YellowFlipTop || isPetHoneyBearBottle235YellowFlipTop || isPetHoneyJar183WhiteFlipTop || isPetHoneyJar360BrownBlackTamperEvidentCap || isPetHoneyJar195BlackTamperEvidentCap || isPetHoneyBottle500TamperEvidentSpout || isPetHoneySqueezeBottle320YellowFlipTop || isPetHoneySqueezeBottle356YellowFlipTop || isPetHoneySqueezeBottle369YellowFlipTop || isPetHoneySqueezeBottle175YellowFlipTop || isPetInvertedHoneyBottle225GoldValve || isPetHoneySqueezeBottle283WhiteFlipTop || isPetInvertedHoneyBottle356WhiteFlipTop || isPetHoneyJar353BrownTwoPieceCap || isPetHoneySqueezeBottle257BlackFlipTop || isPetHoneySqueezeBottle264YellowSiliconeValve || isPetInvertedHoneyBottle354YellowStandUpCap || isPetHoneyJar170BrownBlackTamperEvidentCap || isPetHoneyJar170BlackTamperEvidentCap || isPetHoneyJar750WhiteTamperEvidentCap || isPetHoneyJar325WhiteTamperEvidentCap || isPetHoneySqueezeBottle91YellowValve || isPetHoneyJar220GoldScrewLid || isPetHoneyJar498BlackPerforatedCapRestricted || isPetHoneySqueezeBottle375OrangeNozzle || isPetHoneySqueezeBottle183YellowNozzle || isPetHoneySqueezeBottle368OrangeNozzle || isPetRoundHoneyJar223WhiteScrewLid || isPpHoneyBeverageBottle306FlipTopSpout || isPetMiniHoneyJar78ClampLid || isPetHoneySqueezeBottle250 || isPetHoneySqueezeBottle360 || isPetHoneyJar180 || isPetHoneyBearBottle160 || isLdpeHoneySqueezeBottle720 || isPetInvertedHoneyBottle320 || isPetInvertedHoneyBottle360 || isPetHoneySqueezeBottle180 || isPetHoneySqueezeBottle250FlipTop || isPetInvertedHoneyBottle720 || isPetInvertedHoneyBottle355 || isPetHoneySqueezeBottle230 || isPetHoneySqueezeBottle186 || isPetHoneySqueezeBottle365 || isPetHoneySqueezeBottle730 || isPetHoneySqueezeBottle290 || isPetHoneySqueezeBottle490 || isPetHoneySqueezeBottle300Nozzle || isMiniPetHoneyBearBottle45 || isPetHoneySqueezeBottle250Valve || isPetHoneySqueezeBottle225Valve || isPetHoneySqueezeBottle420Restricted || isPetInvertedHoneyBottle729Restricted || isPetInvertedHoneyBottle730ValveRestricted || isPetHoneyBottle952Restricted || isPetHoneySqueezeBottle290PointedNozzle || isPetHoneySqueezeBottle357PointedNozzle || isPetHoneySqueezeBottle183RedValve || isPetInvertedHoneyBottle247GoldValve || isPeHoneySqueezeBottle346YellowFlipTop || isPetHoneyBearBottle250Spp2051 || isOvalInverted360 || isRibbed180,
    useLatestProductTemplate = isPetUpsideDownHoneyBottle240WideYellowCap || isPetHoneySqueezeBottle640OrangeFlipTop || isPetHoneySqueezeBottle320GreenFlipTop || isPetInvertedHoneyBottle270BlackStandUp || isPetHotHoneyBottle240BlackNozzle || isPetInvertedHoneyBottle240YellowStandUp || isPetHoneyBearBottle240BlackFlipTop || isPeHoneyJug3kg || isRoundedSquareGlassHoneyJar100 || isSquareGlassHoneyJar100 || isSquareGlassHoneyJar80 || isHexagonalGlassHoneyJar180 || isHexagonalGlassHoneyJar100 || isHexagonalGlassHoneyJar85 || isGlassBeehiveJarRange || isAbsHoneycombBox112 || isLatestProductTemplate,
    isEnhancedProduct =
      isPetUpsideDownHoneyBottle240WideYellowCap ||
      isPetHoneySqueezeBottle640OrangeFlipTop ||
      isPetHoneySqueezeBottle320GreenFlipTop ||
      isPetInvertedHoneyBottle270BlackStandUp ||
      isPetHotHoneyBottle240BlackNozzle ||
      isPetInvertedHoneyBottle240YellowStandUp ||
      isPetHoneyBearBottle240BlackFlipTop ||
      isPeHoneyJug3kg ||
      isRoundedSquareGlassHoneyJar100 ||
      isSquareGlassHoneyJar100 ||
      isSquareGlassHoneyJar80 ||
      isHexagonalGlassHoneyJar180 ||
      isHexagonalGlassHoneyJar100 ||
      isHexagonalGlassHoneyJar85 ||
      isGlassBeehiveJarRange ||
      isAbsHoneycombBox112 ||
      isPetInvertedHoneyBottle148Restricted ||
      isPetHoneyBottle245OrangeFlipTop ||
      isPetHoneyBottle190YellowValve ||
      isPetHoneySqueezeBottle270YellowFlipTop ||
      isPetHoneyBearBottle235YellowFlipTop ||
      isPetHoneyJar183WhiteFlipTop ||
      isPetHoneyJar360BrownBlackTamperEvidentCap ||
      isPetHoneyJar195BlackTamperEvidentCap ||
      isPetHoneyBottle500TamperEvidentSpout ||
      isPetHoneySqueezeBottle320YellowFlipTop ||
      isPetHoneySqueezeBottle356YellowFlipTop ||
      isPetHoneySqueezeBottle369YellowFlipTop ||
      isPetHoneySqueezeBottle175YellowFlipTop ||
      isPetInvertedHoneyBottle225GoldValve ||
      isPetHoneySqueezeBottle283WhiteFlipTop ||
      isPetInvertedHoneyBottle356WhiteFlipTop ||
      isPetHoneyJar353BrownTwoPieceCap ||
      isPetHoneySqueezeBottle257BlackFlipTop ||
      isPetHoneySqueezeBottle264YellowSiliconeValve ||
      isPetInvertedHoneyBottle354YellowStandUpCap ||
      isPetHoneyJar170BrownBlackTamperEvidentCap ||
      isPetHoneyJar170BlackTamperEvidentCap ||
      isPetHoneyJar750WhiteTamperEvidentCap ||
      isPetHoneyJar325WhiteTamperEvidentCap ||
      isPetHoneySqueezeBottle91YellowValve ||
      isAluminumScrewCapSeries ||
      isMetalTwistOffLidSeries ||
      isPlasticScrewCapSeries ||
      isInvertedValveCapSeries ||
      isPointedNozzleCapSeries ||
      isFlipTopCapSeries ||
      isOvalPetBottleSeries ||
      isPetHoneyBottle360 ||
      isPetHoneySqueezeBottle250 ||
      isPetHoneySqueezeBottle360 ||
      isPetHoneyJar180 ||
      isPetHoneyBearBottle160 ||
      isLdpeHoneySqueezeBottle720 ||
      isPetInvertedHoneyBottle320 ||
      isPetInvertedHoneyBottle360 ||
      isPetHoneySqueezeBottle180 ||
      isPetHoneySqueezeBottle250FlipTop ||
      isPetInvertedHoneyBottle720 ||
      isPetInvertedHoneyBottle355 ||
      isPetHoneySqueezeBottle230 ||
      isPetHoneySqueezeBottle186 ||
      isPetHoneySqueezeBottle365 ||
      isPetHoneySqueezeBottle730 ||
      isPetHoneySqueezeBottle290 ||
      isPetHoneySqueezeBottle490 ||
      isPetHoneySqueezeBottle300Nozzle ||
      isMiniPetHoneyBearBottle45 ||
      isPetHoneyBearBottle250Spp2051 ||
      isPetHoneySqueezeBottle250Valve ||
      isPetHoneySqueezeBottle225Valve ||
      isPetHoneySqueezeBottle420Restricted ||
      isPetInvertedHoneyBottle729Restricted ||
      isPetInvertedHoneyBottle730ValveRestricted ||
      isPetHoneyBottle952Restricted ||
      isPetHoneySqueezeBottle290PointedNozzle ||
      isPetHoneySqueezeBottle357PointedNozzle ||
      isPetHoneySqueezeBottle183RedValve ||
      isPetInvertedHoneyBottle247GoldValve ||
      isPeHoneySqueezeBottle346YellowFlipTop ||
      isPetMiniHoneyJar78ClampLid ||
      isPpHoneyBeverageBottle306FlipTopSpout ||
      isPetHoneySqueezeBottle375OrangeNozzle ||
      isPetHoneyJar498BlackPerforatedCapRestricted ||
      isPetHoneyJar220GoldScrewLid ||
      isPetHoneySqueezeBottle183YellowNozzle ||
      isPetHoneySqueezeBottle368OrangeNozzle ||
      isPetRoundHoneyJar223WhiteScrewLid ||
      isMiniGlassJarShapes ||
      isRoundPetJarSeries ||
      isAluminiumCapPetJarSeries ||
      isScrewCapPetJarSeries ||
      isWideMouthJarShapes ||
      isMiniPetNozzleSeries ||
      isBear175 ||
      isBear320 ||
      isBear250 ||
      isBearOptions ||
      isPointedCapSeries ||
      isTallPetSeries ||
      isFlatProfileSeries ||
      isRibbedWideMouthJarSeries ||
      isRibbed180 ||
      isHexagon360 ||
      isWideMouth370 ||
      isMiniGlass25 ||
      isHexagonGlassSeries ||
      isBeehiveGlassSeries ||
      isCylindricalNozzleSeries ||
      isRibbedPetSeries ||
      isCompactInvertedSeries ||
      isOvalInverted360 ||
      isHandledJarSeries ||
      isSquarePetJarSeries ||
      isSmallWideMouthJarSeries;
  const others = products
    .filter(
      (x) =>
        x.slug !== p.slug &&
        (isClosure
          ? x.categories.includes("closures")
          : x.material === p.material),
    )
    .sort(
      (a, b) =>
        b.categories.filter((c) => p.categories.includes(c)).length -
        a.categories.filter((c) => p.categories.includes(c)).length,
    )
    .slice(0, 3);
  const capacities = p.variants
    .map((v) => parseFloat(v.volume))
    .filter(Number.isFinite);
  const volumeLabel = single
    ? first.volume
    : capacities.length
      ? `${Math.min(...capacities)}${Math.min(...capacities) !== Math.max(...capacities) ? "–" + Math.max(...capacities) : ""} ml`
      : "";
  const honeyLabel =
    single && !isClosure && !/confirm/i.test(first.honeyWeight)
      ? `Approx. ${first.honeyWeight} honey`
      : "";
  const quotePrompt = isClosure
    ? `For ${p.title}, include the compatible bottle or jar reference, quantity, color, outlet, liner or valve requirements and destination. We will confirm the proposed assembly and packing before quoting.`
    : `For ${p.title}, include the selected capacity, target honey fill, order quantity, decoration requirements and destination. We will confirm the proposed assembly and packing before quoting.`;
  const properties = isAbsHoneycombBox112
    ? [
        { "@type": "PropertyValue", name: "Recorded content reference", value: "340 g" },
        { "@type": "PropertyValue", name: "Pack-out", value: "Confirm with actual honeycomb dimensions and fill" },
      ]
    : isClosure
    ? [
        {
          "@type": "PropertyValue",
          name: "Compatible finish",
          value: p.volume,
        },
        {
          "@type": "PropertyValue",
          name: "Outlet / seal",
          value: p.honeyWeight,
        },
      ]
    : [
        { "@type": "PropertyValue", name: "Water capacity", value: p.volume },
        {
          "@type": "PropertyValue",
          name: "Reference honey fill",
          value: p.honeyWeight,
        },
      ];
  const productSubtitle = isBrownPetHoneyBottle720OrangeTamperEvident
    ? "Translucent brown PET honey bottle with an orange flip-top cap and transparent tamper-evident band for approximately 1 kg fills"
    : isPetInvertedHoneyBottle360WideYellowFlipTop
    ? "Clear tall rectangular PET cap-down honey bottle with a wide yellow stand-up flip-top cap for approximately 500 g fills"
    : isPetHoneySqueezeBottle155YellowTwistNozzle
    ? "Clear tall tapered PET honey squeeze bottle with a yellow twist-open pointed-nozzle cap for approximately 220 g fills"
    : isPetInvertedHoneyBottle285WideYellowCap
    ? "Clear rectangular PET cap-down honey bottle with a wide yellow stand-up cap for approximately 400 g fills"
    : isPetHoneySqueezeBottle265YellowTwistNozzle
    ? "Clear tapered PET honey squeeze bottle with a yellow twist-open pointed-nozzle cap for approximately 375 g fills"
    : isPetUpsideDownHoneyBottle240WideYellowCap
    ? "Clear rectangular PET cap-down honey bottle with a wide yellow stand-up flip-top cap for approximately 340 g fills"
    : isPetHoneySqueezeBottle640OrangeFlipTop
    ? "Clear PET honey squeeze bottle with an orange flip-top cap for approximately 907 g or 32 oz honey fills"
    : isPetHoneySqueezeBottle320GreenFlipTop
    ? "Clear PET honey squeeze bottle with a green flip-top cap for approximately 454 g or 16 oz honey fills"
    : isPetInvertedHoneyBottle270BlackStandUp
    ? "Clear PET cap-down honey bottle with a black stand-up flip-top cap for approximately 374 g or 13.2 oz honey fills"
    : isPetHotHoneyBottle240BlackNozzle
    ? "Tall clear PET hot honey squeeze bottle with a black pointed-nozzle flip-top cap for approximately 340 g or 12 oz fills"
    : isPetInvertedHoneyBottle240YellowStandUp
    ? "Clear PET cap-down honey bottle with a yellow stand-up flip-top cap for approximately 340 g or 12 oz honey fills"
    : isPetHoneyBearBottle240BlackFlipTop
    ? "Clear PET honey bear bottle with a black flip-top dispensing cap for approximately 340 g or 12 oz honey fills"
    : isPeHoneyJug3kg
    ? "Natural PE handled honey jug with a yellow PP screw cap for approximately 3 kg honey fills"
    : isRoundedSquareGlassHoneyJar100
    ? "Clear rounded square glass honey jar with a black screw lid for approximately 140 g honey fills"
    : isSquareGlassHoneyJar100
    ? "Straight-sided clear square glass jar with a black screw lid for honey, jam and preserve packs"
    : isSquareGlassHoneyJar80
    ? "Compact clear square glass honey jar with a black screw lid for approximately 110 g honey fills"
    : isHexagonalGlassHoneyJar180
    ? "Clear six-sided glass honey jar with a black screw lid for approximately 250 g honey fills"
    : isHexagonalGlassHoneyJar100
    ? "Clear six-sided glass honey jar with a black screw lid for approximately 140 g honey fills"
    : isHexagonalGlassHoneyJar85
    ? "Compact clear six-sided glass honey jar with a black screw lid for approximately 120 g honey fills"
    : isGlassBeehiveJarRange
    ? "Clear ribbed glass beehive honey jars in four current capacities, with custom capacities available"
    : isAbsHoneycombBox112
    ? "H-07 square ivory ABS honeycomb box with a clear PS snap-on lid and 340 g recorded content reference"
    : isPetInvertedHoneyBottle148Restricted
    ? "Restricted YGS-SPP2859 148 mL clear inverted PET honey squeeze bottle with a white 38 mm flip-top stand-up cap"
    : isPetInvertedHoneyBearBottle168Restricted
    ? "Restricted YGS-SPP2849 168 mL clear inverted bear-shaped PET honey bottle with a yellow 37-400 flip-top stand-up cap"
    : isPetHoneyBottle245OrangeFlipTop
    ? "Private-mould YGS-SPP2644 245 mL clear broad-shouldered PET honey bottle with an orange hinged flip-top dispensing cap"
    : isPetHoneyBottle190YellowValve
    ? "YGS-SPP2618 compact 190 mL clear straight-sided PET honey bottle shown with a yellow 36.5-400 silicone-valve flip-top cap"
    : isPetPigHoneyBottle420Restricted
    ? "Restricted YGS-SPP2593 clear 420 mL pig-shaped PET honey bottle with a natural 38 mm tamper-evident dispensing cap"
    : isPetHoneySqueezeBottle270YellowFlipTop
    ? "YGS-SPP2390 clear 270 mL ribbed PET honey squeeze bottle with a yellow 37-400 hinged flip-top dispensing cap"
    : isPetHoneyBearBottle235YellowFlipTop
    ? "YGS-SPP2286 clear 235 mL PET honey bear bottle with a yellow 37-400 wide flip-top dispensing cap"
    : isPetHoneyJar183WhiteFlipTop
    ? "YGS-SPP1988 compact 183 mL clear PET honey jar with a white 37-400 wide flip-top dispensing cap"
    : isPetHoneyJar360BrownBlackTamperEvidentCap
    ? "YGS-SPP1968-Z 360 mL brown PET honey jar with a black 63 mm tamper-evident screw cap"
    : isPetHoneyJar195BlackTamperEvidentCap
    ? "YGS-SPP1967 compact 195 mL black PET honey jar with a black 57 mm tamper-evident screw cap"
    : isPetHoneyBottle500TamperEvidentSpout
    ? "YGS-SPP1794 500 mL clear PET honey bottle with a clear-and-black tamper-evident dispensing spout cap"
    : isPetHoneySqueezeBottle320YellowFlipTop
    ? "YGS-SPP1658 320 mL clear PET broad ribbed honey squeeze bottle with a yellow hinged flip-top cap"
    : isPetHoneySqueezeBottle356YellowFlipTop
    ? "YGS-SPP1640 356 mL clear PET broad ribbed honey squeeze bottle with a yellow 37-400 hinged flip-top cap"
    : isPetHoneySqueezeBottle369YellowFlipTop
    ? "YGS-SPP1612 369 mL clear PET broad ribbed honey squeeze bottle with a yellow 37-400 hinged flip-top cap"
    : isPetHoneySqueezeBottle175YellowFlipTop
    ? "YGS-SPP1477 175 mL clear PET ribbed honey squeeze bottle with a yellow 37-400 hinged flip-top cap"
    : isPetInvertedHoneyBottle225GoldValve
    ? "YGS-SPP1229 clear 224.6 mL PET inverted honey bottle with a deep-gold silicone-valve stand-up cap"
    : isPetHoneySqueezeBottle283WhiteFlipTop
    ? "YGS-SPP0833 283 mL clear PET honey squeeze bottle with a white 37-400 hinged flip-top cap"
    : isPetInvertedHoneyBottle356WhiteFlipTop
    ? "YGS-SPP0832 356 mL clear PET inverted honey bottle with a white 37-400 stand-up flip-top cap"
    : isPetHoneyJar353BrownTwoPieceCap
    ? "YGS-SPP0010 353 mL clear PET jar with a brown two-piece closure and semi-transparent protective outer cover"
    : isPetHoneySqueezeBottle257BlackFlipTop
    ? "GF-030 257 mL clear PET bottle with a black 38-400 hinged flip-top dispensing closure"
    : isPetHoneySqueezeBottle264YellowSiliconeValve
    ? "GF-025 pear-shaped 264 mL clear PET bottle with a yellow 31-400 silicone-valve flip-top closure"
    : isPetInvertedHoneyBottle354YellowStandUpCap
    ? "G-32 cap-down 354 mL clear PET bottle with a wide yellow supporting flip-top closure"
    : isAluminumScrewCapSeries
    ? "Lightweight metallic closures matched to threaded PET honey jar finishes"
    : isMetalTwistOffLidSeries
    ? "Lug-matched tinplate lids for sealed glass honey jar programs"
    : isPlasticScrewCapSeries
    ? "Ribbed reclosable caps matched to complete wide-mouth PET jar finishes"
    : isInvertedValveCapSeries
    ? "Wide-base supporting closures for stable cap-down honey dispensing"
    : isPointedNozzleCapSeries
    ? "Bottle-matched tapered nozzles for controlled directional honey dispensing"
    : isRibbed180
      ? "G-07 compact 183 mL clear PET bottle with a 31-400 neck and protected yellow silicone-valve flip-top cap"
    : isFlipTopCapSeries
      ? "Model-matched hinged dispensing caps for upright PET honey bottles"
    : isOvalPetBottleSeries
      ? "Two clear oval PET formats for approximately 480 g and 500 g honey fills"
    : isPetHoneyBottle360
      ? "Clear upright packaging for approximately 500 g honey fills"
    : isPetHoneySqueezeBottle250
      ? "Matched 250 ml bottle and silicone outlet for controlled honey dispensing"
    : isPetHoneySqueezeBottle360
      ? "F-001 upright bottle with a 38-410 neck and double-wall tamper-evident cap"
    : isPetHoneyJar180
      ? "FD-95 compact wide-mouth jar with a 57 mm neck reference and tamper-evident cap"
    : isPetHoneyBearBottle160
      ? "G-02 compact bear-shaped bottle with a 37-400 neck and matched yellow dispensing cap"
    : isLdpeHoneySqueezeBottle720
      ? "G-09 flexible large-format bottle with a 37-400 neck and matched yellow dispensing cap"
    : isPetInvertedHoneyBottle320
      ? "G-104 cap-down bottle with a 28-400 neck and matched stand-up silicone valve closure"
    : isPetInvertedHoneyBottle360
      ? "G-105 cap-down bottle with a 28 mm neck reference and matched yellow supporting closure"
    : isPetHoneySqueezeBottle180
      ? "G-109 compact rounded bottle with a 37-400 neck and matched yellow flip-top cap"
    : isPetHoneySqueezeBottle250FlipTop
      ? "G-111 honey bear bottle with a 37-400 neck and matched yellow flip-top cap"
    : isPetInvertedHoneyBottle720
      ? "G-112 cap-down bottle with a 37-400 neck and wide orange tamper-evident stand-up cap"
    : isPetInvertedHoneyBottle355
      ? "G-35 cap-down bottle with a 28 mm neck reference and yellow tamper-evident stand-up cap"
    : isPetHoneySqueezeBottle230
      ? "G-41 slim upright bottle with a 37-400 neck, yellow flip-top cap and induction liner"
    : isPetHoneySqueezeBottle186
      ? "G-017 compact rounded bottle with a 37-400 neck, yellow flip-top cap and induction liner"
    : isPetHoneySqueezeBottle365
      ? "GF-018 rounded retail bottle with a 37-400 neck, yellow flip-top cap and induction liner"
    : isPetHoneySqueezeBottle730
      ? "GF-019 large rounded bottle with a 37-400 neck, yellow flip-top cap and induction liner"
    : isPetHoneySqueezeBottle290
      ? "GF-037 slim bottle with a white flip-top cap and T3 silicone dispensing valve"
    : isPetHoneySqueezeBottle490
      ? "YGS-SPP0519 rounded bottle with a 38-400 neck, yellow flip-top cap and induction liner"
    : isPetHoneySqueezeBottle300Nozzle
      ? "YGS-SPP0819 tall bottle with a 38-400 finish and white covered nozzle closure"
    : isMiniPetHoneyBearBottle45
      ? "YGS-SPP1651 mini bear bottle with a 24-410 reference finish and yellow screw cap"
    : isPetHoneyBearBottle250Spp2051
      ? "YGS-SPP2051 honey bear bottle with a 38-400 neck, yellow flip-top cap and induction liner"
    : isPetHoneySqueezeBottle250Valve
      ? "YGS-SPP2279 tall bottle with a 38-400 neck and transparent dual-colour silicone valve cap"
    : isPetHoneySqueezeBottle225Valve
      ? "YGS-SPP2827 slim bottle with a 38-400 neck and transparent dual-colour silicone valve cap"
    : isPetHoneyJar170BrownBlackTamperEvidentCap
      ? "FD-99Z compact brown PET honey jar with a 57 mm neck reference, black GZ-89 tamper-evident cap and selectable liner routes"
    : isPetHoneyJar170BlackTamperEvidentCap
      ? "FD-99 compact clear PET honey jar with a 57 mm neck reference, black GZ-89 tamper-evident cap and selectable liner routes"
    : isPetHoneyJar750WhiteTamperEvidentCap
      ? "FD-98 large clear PET honey jar with an 82 mm neck reference, white GZ-85 tamper-evident cap and foamed-foil liner route"
    : isPetHoneyJar325WhiteTamperEvidentCap
      ? "FD-85 compact clear PET honey jar with a 63-410 finish, white GZ-90 tamper-evident cap and selectable liner routes"
    : isPetHoneySqueezeBottle91YellowValve
      ? "F-003 slim clear PET squeeze bottle with a 32 mm finish and protected yellow silicone valve flip-top cap"
    : isPetHoneyJar220GoldScrewLid
      ? "AD-4 compact rounded clear PET jar with a wide 57 mm finish, gold GZ-75 screw lid and selectable liner routes"
    : isPetHoneyJar498BlackPerforatedCapRestricted
      ? "Restricted AD-10 barrel-profile clear PET honey jar with a 63 mm finish and black perforated screw cap"
    : isPetHoneySqueezeBottle375OrangeNozzle
      ? "A54 cylindrical clear PET squeeze bottle with a 41-410 neck and orange pointed-nozzle dispensing cap"
    : isPetHoneySqueezeBottle183YellowNozzle
      ? "A52 tapered clear PET squeeze bottle with a 33 mm neck reference and yellow pointed-nozzle dispensing cap"
    : isPetHoneySqueezeBottle368OrangeNozzle
      ? "A51 tapered clear PET squeeze bottle with a 41-410 neck and orange pointed-nozzle dispensing cap"
    : isPetRoundHoneyJar223WhiteScrewLid
      ? "A42-1 rounded clear PET jar with a wide 57-410 finish, white ribbed screw lid and selectable liner routes"
    : isPpHoneyBeverageBottle306FlipTopSpout
      ? "YGS-SPP1712 semi-transparent PP liquid bottle with a recessed label panel and hinged flip-top spout cap"
    : isPetMiniHoneyJar78ClampLid
      ? "YGS-SPP1642 compact clear PET mini jar with a transparent swing-top clamp lid and metal wire bail"
    : isPeHoneySqueezeBottle346YellowFlipTop
      ? "YGS-SPP1468 soft semi-transparent PE bottle with a 31-400 neck and yellow hinged flip-top dispensing cap"
    : isPetInvertedHoneyBottle247GoldValve
      ? "YGS-SPP1230 compact cap-down bottle with a 28 mm finish reference and deep-gold silicone valve stand-up cap"
    : isPetHoneySqueezeBottle183RedValve
      ? "A72 compact straight-sided bottle with a 42-400 neck and red flip-top cap with optional silicone valve"
    : isPetHoneySqueezeBottle357PointedNozzle
      ? "A53 straight-sided bottle with a 38 mm finish and yellow pointed-nozzle cap"
    : isPetHoneySqueezeBottle290PointedNozzle
      ? "A26 tapered bottle with a 30 mm finish reference, yellow pointed-nozzle cap and transparent overcap"
    : isPetHoneyBottle952Restricted
      ? "Restricted Becky private-mould barrel bottle with a yellow wide dispensing cap"
    : isPetInvertedHoneyBottle730ValveRestricted
      ? "Restricted private-mould inverted bottle with a wide white silicone valve stand-up cap"
    : isPetInvertedHoneyBottle729Restricted
      ? "Restricted Becky private-mould inverted bottle with a wide red stand-up flip-top cap"
    : isPetHoneySqueezeBottle420Restricted
      ? "Restricted Felice private-mould bottle with a white T3 silicone valve flip-top cap"
    : isOvalInverted360
      ? "G-12 oval cap-down bottle with a 28 mm neck reference and matched yellow supporting closure"
    : isMiniGlassJarShapes
    ? "Three compact glass jar formats for approximately 110 g and 140 g honey fills"
    : isRoundPetJarSeries
    ? "Four clear PET jar formats for approximately 500 g, 525 g and 1 kg honey fills"
    : isAluminiumCapPetJarSeries
    ? "Four clear PET jar formats with coordinated aluminum-cap options for approximately 500 g and 1 kg honey fills"
    : isScrewCapPetJarSeries
    ? "Seven clear PET screw-cap jar formats for approximately 480 g, 500 g and 1 kg honey fills"
    : isWideMouthJarShapes
    ? "Three clear PET jar profiles for approximately 300 g and 500 g honey fills"
    : isMiniPetNozzleSeries
      ? "Two compact PET dispensing formats for approximately 80 g and 175 g honey fills"
      : isBear175
        ? "Compact bear-shaped packaging for approximately 227 g honey fills"
        : isRibbedWideMouthJarSeries
          ? "Six ribbed wide-mouth PET formats for approximately 500 g–1.25 kg honey fills"
          : isFlatProfileSeries
            ? "Five flat-profile PET formats for approximately 210–750 g honey fills"
            : isTallPetSeries
              ? "Eight tall clear PET formats for approximately 120–700 g honey fills"
              : isPointedCapSeries
                ? "Seven clear PET formats for approximately 300 g–1 kg honey fills"
                : isBearOptions
                  ? "Five molded PET bear formats for approximately 84–500 g honey fills"
                  : isBear320
                    ? "Clear bear-shaped packaging for approximately 450 g honey fills"
                    : isBear250
                      ? "Compact bear-shaped packaging for approximately 350 g honey fills"
                      : isRibbed180
                        ? "Compact 183 mL clear PET packaging with a protected yellow silicone-valve flip-top cap"
                        : isHexagon360
                          ? "Faceted PET packaging for approximately 500 g honey fills"
                          : isWideMouth370
                            ? "Wide-mouth PET packaging for approximately 500 g honey fills"
                            : isMiniGlass25
                              ? "Compact glass packaging for approximately 35 g honey portions"
                              : isHexagonGlassSeries
                                ? "Faceted glass packaging in 85, 100 and 180 ml sizes"
                                : isBeehiveGlassSeries
                                  ? "Ribbed glass packaging for approximately 250 g to 1 kg honey fills"
                                  : isCylindricalNozzleSeries
                                    ? "Straight-sided PET packaging for controlled nozzle dispensing"
                                    : isRibbedPetSeries
                                      ? "Nine ribbed PET formats for approximately 100 g to 1 kg honey fills"
                                      : isOvalInverted360
                                        ? "Cap-down PET packaging for approximately 500 g honey fills"
                                        : isHandledJarSeries
                                          ? "Seven handled PET jar formats for approximately 750 g to 3 kg honey fills"
                                          : isSquarePetJarSeries
                                            ? "Coordinated square-style PET jars for approximately 500 g and 610 g honey fills"
                                            : isSmallWideMouthJarSeries
                                              ? "Seven compact PET jars for approximately 250–280 g honey fills"
                                              : "Eight cap-down PET formats for ready-to-dispense honey packs";
  const enhancedHighlights = isBrownPetHoneyBottle720OrangeTamperEvident
    ? [
        "Approx. 720 mL water capacity",
        "Approx. 1 kg honey",
        "Translucent brown PET cylindrical body",
        "Stepped shoulder and broad label panels",
        "Orange PP flip-top dispensing cap",
        "Transparent tamper-evident band",
      ]
    : isPetInvertedHoneyBottle360WideYellowFlipTop
    ? [
        "Approx. 360 mL water capacity",
        "Approx. 500 g honey",
        "Clear tall rectangular PET cap-down body",
        "Broad front and back label panels",
        "Wide yellow PP stand-up flip-top cap",
        "Bottle and closure supplied as one pack",
      ]
    : isPetHoneySqueezeBottle155YellowTwistNozzle
    ? [
        "Approx. 155 mL water capacity",
        "Approx. 220 g honey",
        "Clear tall tapered PET squeeze body",
        "Broad front and back label panels",
        "Yellow PP twist-open nozzle cap",
        "Bottle and closure supplied as one pack",
      ]
    : isPetInvertedHoneyBottle285WideYellowCap
    ? [
        "Approx. 285 mL water capacity",
        "Approx. 400 g honey",
        "Clear rectangular PET cap-down body",
        "Broad front and back label panels",
        "Wide yellow PP stand-up cap",
        "Bottle and closure supplied as one pack",
      ]
    : isPetHoneySqueezeBottle265YellowTwistNozzle
    ? [
        "Approx. 265 mL water capacity",
        "Approx. 375 g honey",
        "Clear tapered PET squeeze body",
        "Pear-shaped retail profile",
        "Yellow PP twist-open nozzle cap",
        "Bottle and closure supplied as one pack",
      ]
    : isPetUpsideDownHoneyBottle240WideYellowCap
    ? [
        "Approx. 240 mL water capacity",
        "Approx. 340 g honey",
        "Clear rectangular PET cap-down body",
        "Broad front and back label panels",
        "Wide yellow PP stand-up flip-top cap",
        "Bottle and closure supplied as one pack",
      ]
    : isPetHoneySqueezeBottle640OrangeFlipTop
    ? [
        "Approx. 640 mL water capacity",
        "Approx. 907 g / 32 oz honey",
        "Clear PET honeycomb-shoulder body",
        "Ribbed grip and broad label panels",
        "Orange PP flip-top dispensing cap",
        "Approx. 189 × 89 × 60 mm",
      ]
    : isPetHoneySqueezeBottle320GreenFlipTop
    ? [
        "Approx. 320 mL water capacity",
        "Approx. 454 g / 16 oz honey",
        "Clear PET honeycomb-shoulder body",
        "Ribbed grip and broad label panels",
        "Green PP flip-top dispensing cap",
        "Approx. 45 × 67 × 159 mm",
      ]
    : isPetInvertedHoneyBottle270BlackStandUp
    ? [
        "Approx. 270 mL water capacity",
        "Approx. 374 g / 13.2 oz honey",
        "Clear PET curved cap-down body",
        "Broad front and back label panels",
        "Black PP stand-up flip-top cap",
        "Approx. 46 × 59 × 159 mm",
      ]
    : isPetHotHoneyBottle240BlackNozzle
    ? [
        "Approx. 240 mL water capacity",
        "Approx. 340 g / 12 oz honey",
        "Tall clear PET squeeze body",
        "Broad front and back label panels",
        "Black PP pointed-nozzle flip-top cap",
        "Empty bottle and closure supplied together",
      ]
    : isPetInvertedHoneyBottle240YellowStandUp
    ? [
        "Approx. 240 mL water capacity",
        "Approx. 340 g / 12 oz honey",
        "Clear PET cap-down body",
        "Broad front and back label panels",
        "Yellow PP stand-up flip-top cap",
        "Bottle and closure supplied as one pack",
      ]
    : isPetHoneyBearBottle240BlackFlipTop
    ? [
        "240 mL water capacity",
        "Approx. 340 g / 12 oz honey",
        "Clear PET bear body",
        "38-400 neck reference",
        "Black PP flip-top cap",
        "Approx. 177 × 81 × 63 mm",
      ]
    : isPeHoneyJug3kg
    ? [
        "3 kg handled PE honey jug",
        "2200 mL water capacity",
        "Approx. 3 kg honey fill",
        "236 × 159 × 90 mm",
        "118 g natural PE body",
        "Yellow 60 mm PP screw cap",
      ]
    : isRoundedSquareGlassHoneyJar100
    ? [
        "Model YGS-SPP0588",
        "100 mL glass jar",
        "Approx. 140 g honey fill",
        "58 × 77 mm",
        "Rounded square glass body",
        "Black screw lid",
      ]
    : isSquareGlassHoneyJar100
    ? [
        "Model YGS-SPP0587",
        "100 mL glass jar",
        "Approx. 140 g honey fill",
        "55 × 75 mm",
        "Square clear glass body",
        "Black screw lid",
      ]
    : isSquareGlassHoneyJar80
    ? [
        "Model YGS-SPP0586",
        "80 mL glass jar",
        "Approx. 110 g honey fill",
        "51 × 54 mm",
        "Square clear glass body",
        "Black screw lid",
      ]
    : isHexagonalGlassHoneyJar180
    ? [
        "Model YGS-SPP0585",
        "180 mL glass jar",
        "Approx. 250 g honey fill",
        "68 × 86 mm",
        "Hexagonal clear glass body",
        "Black screw lid",
      ]
    : isHexagonalGlassHoneyJar100
    ? [
        "Model YGS-SPP0584",
        "100 mL glass jar",
        "Approx. 140 g honey fill",
        "58 × 82 mm",
        "Hexagonal clear glass body",
        "Black screw lid",
      ]
    : isHexagonalGlassHoneyJar85
    ? [
        "Model YGS-SPP0583",
        "85 mL glass jar",
        "Approx. 120 g honey fill",
        "55 × 72 mm",
        "Hexagonal clear glass body",
        "Black screw lid",
      ]
    : isGlassBeehiveJarRange
    ? [
        "Four current capacities",
        "Models YGS-SPP0448–0451",
        "Approx. 140 g–1,000 g honey fills",
        "Clear ribbed glass bodies",
        "Black screw lid options",
        "Custom capacities available",
      ]
    : isAbsHoneycombBox112
    ? [
        "Model H-07",
        "Ivory ABS lower box",
        "Clear PS snap-on lid",
        "112 × 112 × 41 mm assembled",
        "340 g content reference",
        "240-piece case pack",
      ]
    : isPetInvertedHoneyBottle148Restricted
    ? [
        "Model YGS-SPP2859",
        "Restricted private mould",
        "148 mL water capacity",
        "160 mL brimful capacity",
        "White flip-top stand-up cap",
        "38 mm finish reference",
      ]
    : isPetInvertedHoneyBearBottle168Restricted
    ? [
        "Model YGS-SPP2849",
        "Restricted private mould",
        "168 mL water capacity",
        "180 mL brimful capacity",
        "Yellow flip-top stand-up cap",
        "37-400 finish reference",
      ]
    : isPetHoneyBottle245OrangeFlipTop
    ? [
        "Model YGS-SPP2644",
        "Private-mould clear PET",
        "245 mL water capacity",
        "260 mL brimful capacity",
        "Orange flip-top dispensing cap",
        "40.5 mm outside-diameter reference",
      ]
    : isPetHoneyBottle190YellowValve
    ? [
        "Model YGS-SPP2618",
        "Clear straight-sided PET",
        "190 mL water capacity",
        "200 mL brimful capacity",
        "Silicone valve flip-top cap",
        "36.5-400 finish reference",
      ]
    : isPetPigHoneyBottle420Restricted
    ? [
        "Model YGS-SPP2593",
        "Restricted private mould",
        "420 mL water capacity",
        "434 mL brimful capacity",
        "Natural tamper-evident cap",
        "38 mm finish reference",
      ]
    : isPetHoneySqueezeBottle270YellowFlipTop
    ? [
        "Model YGS-SPP2390",
        "Clear ribbed PET",
        "270 mL water capacity",
        "285 mL brimful capacity",
        "Yellow flip-top cap",
        "37-400 finish reference",
      ]
    : isPetHoneyBearBottle235YellowFlipTop
    ? [
        "Model YGS-SPP2286",
        "Clear PET honey bear",
        "235 mL water capacity",
        "250 mL brimful capacity",
        "Yellow wide flip-top cap",
        "37-400 finish reference",
      ]
    : isPetHoneyJar183WhiteFlipTop
    ? [
        "Model YGS-SPP1988",
        "Clear PET",
        "183 mL water capacity",
        "196 mL brimful capacity",
        "White wide flip-top cap",
        "37-400 finish reference",
      ]
    : isPetHoneyJar360BrownBlackTamperEvidentCap
    ? [
        "Model YGS-SPP1968-Z",
        "Brown PET",
        "360 mL water capacity",
        "400 mL brimful capacity",
        "Black tamper-evident cap",
        "63 mm finish reference",
      ]
    : isPetHoneyJar195BlackTamperEvidentCap
    ? [
        "Model YGS-SPP1967",
        "Black PET presentation",
        "195 mL water capacity",
        "225 mL brimful capacity",
        "Black tamper-evident cap",
        "57 mm finish reference",
      ]
    : isPetHoneyBottle500TamperEvidentSpout
    ? [
        "Model YGS-SPP1794",
        "Clear PET",
        "500 mL water capacity",
        "514 mL brimful capacity",
        "Tamper-evident spout cap",
        "37 mm finish reference",
      ]
    : isPetHoneySqueezeBottle320YellowFlipTop
    ? [
        "Model YGS-SPP1658",
        "Clear PET",
        "320 mL water capacity",
        "334.6 mL brimful capacity",
        "Yellow hinged flip-top cap",
        "37-400 cap-family reference",
      ]
    : isPetHoneySqueezeBottle356YellowFlipTop
    ? [
        "Model YGS-SPP1640",
        "Clear PET",
        "356 mL water capacity",
        "371 mL brimful capacity",
        "Yellow hinged flip-top cap",
        "37-400 neck",
      ]
    : isPetHoneySqueezeBottle369YellowFlipTop
    ? [
        "Model YGS-SPP1612",
        "Clear PET",
        "369 mL water capacity",
        "381 mL brimful capacity",
        "Yellow hinged flip-top cap",
        "37-400 neck",
      ]
    : isPetHoneySqueezeBottle175YellowFlipTop
    ? [
        "Model YGS-SPP1477",
        "Clear PET",
        "175 mL water capacity",
        "190 mL brimful capacity",
        "Yellow hinged flip-top cap",
        "37-400 neck",
      ]
    : isPetInvertedHoneyBottle225GoldValve
    ? [
        "Model YGS-SPP1229",
        "Clear PET",
        "224.6 mL water capacity",
        "230 mL brimful capacity",
        "Deep-gold silicone-valve cap",
        "28 mm finish reference",
      ]
    : isPetHoneySqueezeBottle283WhiteFlipTop
    ? [
        "Model YGS-SPP0833",
        "Clear PET",
        "283 mL water capacity",
        "297 mL brimful capacity",
        "White hinged flip-top cap",
        "37-400 neck",
      ]
    : isPetInvertedHoneyBottle356WhiteFlipTop
    ? [
        "Model YGS-SPP0832",
        "Clear PET",
        "356 mL water capacity",
        "369 mL brimful capacity",
        "White stand-up flip-top cap",
        "37-400 neck",
      ]
    : isPetHoneyJar353BrownTwoPieceCap
    ? [
        "Model YGS-SPP0010",
        "Clear PET",
        "353 mL water capacity",
        "394 mL brimful capacity",
        "Brown two-piece protective cap",
        "60 mm neck reference",
      ]
    : isPetHoneySqueezeBottle257BlackFlipTop
    ? [
        "Model GF-030",
        "Clear PET",
        "257 mL water capacity",
        "270 mL brimful capacity",
        "Black hinged flip-top cap",
        "38-400 neck",
      ]
    : isPetHoneySqueezeBottle264YellowSiliconeValve
    ? [
        "Model GF-025",
        "Clear PET",
        "264 mL water capacity",
        "269 mL brimful capacity",
        "Yellow silicone-valve flip-top cap",
        "31-400 neck",
      ]
    : isPetInvertedHoneyBottle354YellowStandUpCap
    ? [
        "Model G-32",
        "Clear PET",
        "354 mL water capacity",
        "364 mL brimful capacity",
        "Yellow stand-up flip-top cap",
        "26 mm finish reference",
      ]
    : isRibbed180
    ? [
        "Model G-07",
        "Clear PET",
        "183 mL water capacity",
        "190 mL brimful capacity",
        "Yellow silicone valve cap",
        "31-400 neck",
      ]
    : isAluminumScrewCapSeries
    ? [
        "Aluminum construction",
        "Complete threaded-finish match",
        "Liner on request",
        "Silver, gold or selected finish",
        "Torque and reclosure checks",
        "Dent and scratch protection",
      ]
    : isMetalTwistOffLidSeries
    ? [
        "Tinplate construction",
        "Complete glass-lug match",
        "Food-contact sealing compound",
        "Gold, black or selected finish",
        "Vacuum or leakage testing",
        "Removal torque review",
      ]
    : isPlasticScrewCapSeries
    ? [
        "PP construction",
        "Complete jar-finish match",
        "Ribbed gripping surface",
        "Liner or seal on request",
        "Torque and reclosure checks",
        "Black, white or custom color",
      ]
    : isInvertedValveCapSeries
    ? [
        "PP supporting base",
        "Matched inverted bottle",
        "Optional silicone valve",
        "Open-outlet alternative",
        "Cap-down leakage testing",
        "Flow and shut-off review",
      ]
    : isPointedNozzleCapSeries
    ? [
        "PP construction",
        "Bottle-specific screw fit",
        "Narrow tapered outlet",
        "Protective closing tip",
        "Custom color review",
        "Flow and cut-off testing",
      ]
    : isFlipTopCapSeries
      ? [
        "PP construction",
        "28-400 / 38-400 routes",
        "Attached hinged lid",
        "Controlled open outlet",
        "Custom color review",
        "Bottle-specific fit approval",
      ]
    : isOvalPetBottleSeries
      ? [
        "Models G-20 / G-21",
        "Clear PET",
        "350 / 360 ml",
        "Approx. 480 / 500 g honey",
        "38 mm mouth references",
        "Model-specific PP caps",
      ]
    : isPetHoneyBottle360
      ? [
        "Model A54",
        "Clear PET",
        "360 ml",
        "Approx. 500 g honey",
        "38 mm mouth reference",
        "Matched PP cap route",
      ]
    : isPetHoneySqueezeBottle250
      ? [
          "Model A71",
          "Clear PET",
          "250 ml water capacity",
          "41-400 neck finish",
          "PP cap with silicone outlet",
          "MOQ 5,000 pieces",
        ]
    : isPetHoneySqueezeBottle360
      ? [
          "Model F-001",
          "Clear PET",
          "360 mL water capacity",
          "38-410 neck finish",
          "37 mm tamper-evident PP cap",
          "MOQ 5,000 pieces",
        ]
    : isPetHoneyJar180
      ? [
          "Model FD-95",
          "Clear PET",
          "180 mL water capacity",
          "57 mm neck reference",
          "Tamper-evident PE cap",
          "MOQ 5,000 pieces",
        ]
    : isPetHoneyBearBottle160
      ? [
          "Model G-02",
          "Clear PET",
          "160 mL water capacity",
          "37-400 neck finish",
          "Yellow PP flip-top cap",
          "MOQ 5,000 pieces",
        ]
    : isLdpeHoneySqueezeBottle720
      ? [
          "Model G-09",
          "Natural LDPE",
          "720 mL water capacity",
          "37-400 neck finish",
          "Yellow PP flip-top cap",
          "Restricted private mould",
        ]
    : isPetInvertedHoneyBottle320
      ? [
          "Model G-104",
          "Clear PET",
          "320 mL water capacity",
          "28-400 neck finish",
          "Black PP silicone valve cap",
          "MOQ 5,000 sets",
        ]
    : isPetInvertedHoneyBottle360
      ? [
          "Model G-105",
          "Clear PET",
          "360 mL water capacity",
          "28 mm neck reference",
          "Yellow PP stand-up cap",
          "Restricted private mould",
        ]
    : isPetHoneySqueezeBottle180
      ? [
          "Model G-109",
          "Clear PET",
          "180 mL water capacity",
          "37-400 neck finish",
          "Yellow PP flip-top cap",
          "MOQ 5,000 sets",
        ]
    : isPetHoneySqueezeBottle250FlipTop
      ? [
          "Model G-111",
          "Clear PET",
          "250 mL water capacity",
          "37-400 neck finish",
          "Yellow PP flip-top cap",
          "MOQ 5,000 sets",
        ]
    : isPetInvertedHoneyBottle720
      ? [
          "Model G-112",
          "Clear PET",
          "720 mL water capacity",
          "37-400 neck finish",
          "Orange stand-up cap",
          "Restricted private mould",
        ]
    : isPetInvertedHoneyBottle355
      ? [
          "Model G-35",
          "Clear PET",
          "355 mL water capacity",
          "Approx. 500 g reference fill",
          "Yellow tamper-evident cap",
          "Restricted private mould",
        ]
    : isPetHoneySqueezeBottle230
      ? [
          "Model G-41",
          "Clear PET",
          "230 mL water capacity",
          "Approx. 320 g reference fill",
          "Yellow PP flip-top cap",
          "37 mm induction liner",
        ]
    : isPetHoneySqueezeBottle186
      ? [
          "Model G-017",
          "Clear PET",
          "186 mL water capacity",
          "Approx. 260 g reference fill",
          "Yellow PP flip-top cap",
          "37 mm induction liner",
        ]
    : isPetHoneySqueezeBottle365
      ? [
          "Model GF-018",
          "Clear PET",
          "365 mL water capacity",
          "Approx. 500 g reference fill",
          "Yellow PP flip-top cap",
          "37 mm induction liner",
        ]
    : isPetHoneySqueezeBottle730
      ? [
          "Model GF-019",
          "Clear PET",
          "730 mL water capacity",
          "Approx. 1 kg reference fill",
          "Yellow PP flip-top cap",
          "37 mm induction liner",
        ]
    : isPetHoneySqueezeBottle290
      ? [
          "Model GF-037",
          "Clear PET",
          "290 mL water capacity",
          "Approx. 400 g reference fill",
          "White PP flip-top cap",
          "T3 silicone valve",
        ]
    : isPetHoneySqueezeBottle490
      ? [
          "Model YGS-SPP0519",
          "Clear PET",
          "490 mL water capacity",
          "Approx. 700 g reference fill",
          "Yellow PP flip-top cap",
          "37 mm induction liner",
        ]
    : isPetHoneySqueezeBottle300Nozzle
      ? [
          "Model YGS-SPP0819",
          "Clear PET",
          "300 mL water capacity",
          "Approx. 420 g reference fill",
          "White PP nozzle cap",
          "Removable protective cover",
        ]
    : isMiniPetHoneyBearBottle45
      ? [
          "Model YGS-SPP1651",
          "Clear PET",
          "45 mL water capacity",
          "Approx. 60 g reference fill",
          "Yellow PP screw cap",
          "Selected liner route",
        ]
    : isPetHoneyBearBottle250Spp2051
      ? [
          "Model YGS-SPP2051",
          "Clear PET",
          "250 mL water capacity",
          "Approx. 350 g reference fill",
          "Yellow PP flip-top cap",
          "37 mm induction liner",
        ]
    : isPetHoneySqueezeBottle250Valve
      ? [
          "Model YGS-SPP2279",
          "Clear PET",
          "250 mL water capacity",
          "Approx. 350 g reference fill",
          "Dual-colour PP cap",
          "Silicone dispensing valve",
        ]
    : isPetHoneySqueezeBottle225Valve
      ? [
          "Model YGS-SPP2827",
          "Clear PET",
          "225 mL water capacity",
          "Approx. 300 g reference fill",
          "Dual-colour PP cap",
          "Silicone dispensing valve",
        ]
    : isPetHoneyJar170BrownBlackTamperEvidentCap
      ? [
          "Model FD-99Z",
          "Brown PET",
          "170 mL water capacity",
          "215 mL brimful capacity",
          "Black PE GZ-89 cap",
          "57 mm neck reference",
        ]
    : isPetHoneyJar170BlackTamperEvidentCap
      ? [
          "Model FD-99",
          "Clear PET",
          "170 mL water capacity",
          "215 mL brimful capacity",
          "Black PE GZ-89 cap",
          "57 mm neck reference",
        ]
    : isPetHoneyJar750WhiteTamperEvidentCap
      ? [
          "Model FD-98",
          "Clear PET",
          "750 mL water capacity",
          "835 mL brimful capacity",
          "White PE GZ-85 cap",
          "82 mm neck reference",
        ]
    : isPetHoneyJar325WhiteTamperEvidentCap
      ? [
          "Model FD-85",
          "Clear PET",
          "325 mL water capacity",
          "378 mL brimful capacity",
          "White PE GZ-90 cap",
          "63-410 finish",
        ]
    : isPetHoneySqueezeBottle91YellowValve
      ? [
          "Model F-003",
          "Clear PET",
          "91 mL water capacity",
          "97 mL brimful capacity",
          "Yellow silicone valve",
          "32 mm finish reference",
        ]
    : isPetHoneyJar220GoldScrewLid
      ? [
          "Model AD-4",
          "Clear PET",
          "220 mL water capacity",
          "255 mL brimful capacity",
          "Gold PP GZ-75 screw lid",
          "57 mm finish reference",
        ]
    : isPetHoneyJar498BlackPerforatedCapRestricted
      ? [
          "Model AD-10",
          "Restricted private mould",
          "498 mL water capacity",
          "540 mL brimful capacity",
          "Black perforated PP cap",
          "63 mm finish reference",
        ]
    : isPetHoneySqueezeBottle375OrangeNozzle
      ? [
          "Model A54",
          "Clear PET",
          "375 mL water capacity",
          "400 mL brimful capacity",
          "Orange PP pointed-nozzle cap",
          "41-410 neck finish",
        ]
    : isPetHoneySqueezeBottle183YellowNozzle
      ? [
          "Model A52",
          "Clear PET",
          "183 mL water capacity",
          "194 mL brimful capacity",
          "Yellow PP pointed-nozzle cap",
          "33 mm neck reference",
        ]
    : isPetHoneySqueezeBottle368OrangeNozzle
      ? [
          "Model A51",
          "Clear PET",
          "368 mL water capacity",
          "387 mL brimful capacity",
          "Orange PP pointed-nozzle cap",
          "41-410 neck finish",
        ]
    : isPetRoundHoneyJar223WhiteScrewLid
      ? [
          "Model A42-1",
          "Clear PET",
          "223 mL water capacity",
          "271 mL brimful capacity",
          "White PP ribbed screw lid",
          "57-410 neck finish",
        ]
    : isPpHoneyBeverageBottle306FlipTopSpout
      ? [
          "Model YGS-SPP1712",
          "Semi-transparent PP",
          "306 mL water capacity",
          "321 mL brimful capacity",
          "PP flip-top spout cap",
          "38 mm finish reference",
        ]
    : isPetMiniHoneyJar78ClampLid
      ? [
          "Model YGS-SPP1642",
          "Clear PET",
          "78 mL water capacity",
          "99 mL brimful capacity",
          "Transparent PET clamp lid",
          "45 mm finish reference",
        ]
    : isPeHoneySqueezeBottle346YellowFlipTop
      ? [
          "Model YGS-SPP1468",
          "Semi-transparent PE",
          "346 mL water capacity",
          "355 mL brimful capacity",
          "Yellow PP flip-top cap",
          "31-400 neck finish",
        ]
    : isPetInvertedHoneyBottle247GoldValve
      ? [
          "Model YGS-SPP1230",
          "Clear PET",
          "247 mL water capacity",
          "255 mL brimful capacity",
          "Deep-gold PP stand-up cap",
          "Silicone dispensing valve",
        ]
    : isPetHoneySqueezeBottle183RedValve
      ? [
          "Model A72",
          "Clear PET",
          "183 mL water capacity",
          "Approx. 250 g reference fill",
          "Red flip-top dispensing cap",
          "Optional silicone valve",
        ]
    : isPetHoneySqueezeBottle357PointedNozzle
      ? [
          "Model A53",
          "Clear PET",
          "357 mL water capacity",
          "Approx. 500 g reference fill",
          "Yellow pointed-nozzle cap",
          "38 mm finish reference",
        ]
    : isPetHoneySqueezeBottle290PointedNozzle
      ? [
          "Model A26",
          "Clear PET",
          "290 mL water capacity",
          "Approx. 400 g reference fill",
          "Yellow pointed-nozzle cap",
          "Transparent protective overcap",
        ]
    : isPetHoneyBottle952Restricted
      ? [
          "Model KH-2",
          "Restricted private mould",
          "952 mL water capacity",
          "Approx. 1.3 kg reference fill",
          "Yellow wide dispensing cap",
          "62 mm finish reference",
        ]
    : isPetInvertedHoneyBottle730ValveRestricted
      ? [
          "Model G-113",
          "Restricted private mould",
          "730 mL water capacity",
          "Approx. 1 kg reference fill",
          "White silicone valve cap",
          "42 mm finish reference",
        ]
    : isPetInvertedHoneyBottle729Restricted
      ? [
          "Model G-107",
          "Restricted private mould",
          "729 mL water capacity",
          "Approx. 1 kg reference fill",
          "Red PP stand-up cap",
          "42 mm finish reference",
        ]
    : isPetHoneySqueezeBottle420Restricted
      ? [
          "Model YGS-SPP2848",
          "Restricted private mould",
          "420 mL water capacity",
          "Approx. 600 g reference fill",
          "White PP flip-top cap",
          "T3 silicone valve",
        ]
    : isMiniGlassJarShapes
    ? ["3 stock models", "Food-contact glass", "80 / 100 ml", "Approx. 110 / 140 g honey", "45 / 51 mm mouth references", "Model-matched tin lids"]
    : isRoundPetJarSeries
    ? [
        "4 stock models",
        "Clear PET",
        "360–725 ml",
        "Approx. 500 g–1 kg honey",
        "60 mm mouth references",
        "Model-matched PP caps",
      ]
    : isAluminiumCapPetJarSeries
    ? [
        "4 stock models",
        "Clear PET",
        "360 / 730 ml",
        "Approx. 500 g / 1 kg honey",
        "Model-specific neck routes",
        "Coordinated aluminum caps",
      ]
    : isScrewCapPetJarSeries
    ? [
        "7 stock models",
        "Clear PET",
        "348–730 ml",
        "Approx. 480 g–1 kg honey",
        "Model-specific neck routes",
        "Matched PE screw caps",
      ]
    : isWideMouthJarShapes
    ? [
        "Models AD-1 / AD-2 / AD-9",
        "Clear PET",
        "220 / 360 / 370 ml",
        "Approx. 300 / 500 g honey",
        "57-400 / 63-400 neck routes",
        "Model-specific PP / PE caps",
      ]
    : isMiniPetNozzleSeries
      ? [
          "Models A30 / YGS-HZP3024",
          "Clear PET",
          "60 / 125 ml",
          "Approx. 80 / 175 g honey",
          "24 mm / 38-410 neck routes",
          "Model-specific pointed PP caps",
        ]
      : isBear175
        ? [
            "Model G-02",
            "Clear PET",
            "175 ml",
            "Approx. 227 g honey",
            "38-400 neck",
            "Aluminum screw-cap option",
          ]
        : isRibbedWideMouthJarSeries
          ? [
              "6 stock models",
              "Clear PET",
              "360–850 ml",
              "Approx. 500 g–1.25 kg honey",
              "69-400 / model-specific neck routes",
              "Matched PP closures",
            ]
          : isFlatProfileSeries
            ? [
                "5 stock models",
                "Clear PET",
                "150–500 ml",
                "Approx. 210–750 g honey",
                "30-400 / 38-400 neck routes",
                "Matched PP closures",
              ]
            : isTallPetSeries
              ? [
                  "8 stock models",
                  "Clear PET",
                  "90–500 ml",
                  "Approx. 120–700 g honey",
                  "28-400 / 38-400 neck routes",
                  "Model-matched PP / PE closures",
                ]
              : isPointedCapSeries
                ? [
                    "7 stock models",
                    "Clear PET",
                    "200–720 ml",
                    "Approx. 300 g–1 kg honey",
                    "28 / 33 / 38 / 51 mm neck routes",
                    "Model-matched pointed PP caps",
                  ]
                : isBearOptions
                  ? [
                      "5 stock models",
                      "Clear PET",
                      "60–360 ml",
                      "Approx. 84–500 g honey",
                      "24-400 / 30-400 / 38-400 necks",
                      "Model-matched PP caps",
                    ]
                  : isRibbed180
                    ? [
                        "Model G-07",
                        "Clear PET",
                        "183 mL water capacity",
                        "190 mL brimful capacity",
                        "31-400 neck",
                        "Yellow silicone valve cap",
                      ]
                    : isHexagon360
                      ? [
                          "Model A66",
                          "Clear PET",
                          "360 ml",
                          "Approx. 500 g honey",
                          "41-410 neck",
                          "Pointed PP cap",
                        ]
                      : isWideMouth370
                        ? [
                            "Model AD-5",
                            "Clear PET",
                            "370 ml",
                            "Approx. 500 g honey",
                            "63-400 neck",
                            "Matched PP screw cap",
                          ]
                        : isMiniGlass25
                          ? [
                              "Model YGS-BLP0317",
                              "Clear glass",
                              "25 ml",
                              "Approx. 35 g honey",
                              "39-400 neck",
                              "Matched tinplate cap",
                            ]
                          : isHexagonGlassSeries
                            ? [
                                "Models YGS-SPP0583 / 0584 / 0585",
                                "Clear glass",
                                "85 / 100 / 180 ml",
                                "Approx. 120 / 140 / 250 g honey",
                                "45 / 55 mm mouth references",
                                "Matched tinplate lids",
                              ]
                            : isBeehiveGlassSeries
                              ? [
                                  "Models YGS-SPP0449 / 0450 / 0451",
                                  "Clear glass",
                                  "180 / 350 / 720 ml",
                                  "Approx. 250 / 500 / 1,000 g honey",
                                  "51 / 60 / 68 mm mouth references",
                                  "Matched tinplate lids",
                                ]
                              : isCylindricalNozzleSeries
                                ? [
                                    "Models A71 / A72",
                                    "Clear PET",
                                    "250 / 180 ml",
                                    "Approx. 350 / 210 g honey",
                                    "42-400 neck route",
                                    "Matched PP dispensing closures",
                                  ]
                                : isRibbedPetSeries
                                  ? [
                                      "9 stock models",
                                      "Clear PET",
                                      "70–740 ml",
                                      "Approx. 100 g–1 kg honey",
                                      "28-400 / 38-400 necks",
                                      "Model-matched PP closures",
                                    ]
                                  : isCompactInvertedSeries
                                    ? [
                                        "8 stock models",
                                        "Clear PET",
                                        "250–380 ml",
                                        "Cap-down dispensing",
                                        "28 mm mouth references",
                                        "Model-matched PP closures",
                                      ]
                                    : isOvalInverted360
                                      ? [
                                          "Model G-12",
                                          "Clear PET",
                                          "360 mL water capacity",
                                          "Approx. 500 g reference fill",
                                          "28 mm neck reference",
                                          "Yellow PP stand-up cap",
                                        ]
                                      : isHandledJarSeries
                                        ? [
                                            "7 stock models",
                                            "Clear PET",
                                            "500–2,200 ml",
                                            "Approx. 750 g–3 kg honey",
                                            "69 / 85 / 118 mm neck routes",
                                            "Model-matched PP handle caps",
                                          ]
                                        : isSquarePetJarSeries
                                          ? [
                                              "Models FD-85 / FD-100",
                                              "Clear PET",
                                              "360 / 440 ml",
                                              "Approx. 500 / 610 g honey",
                                              "61-400 neck route",
                                              "Matched PP screw caps",
                                            ]
                                          : isSmallWideMouthJarSeries
                                            ? [
                                                "7 stock models",
                                                "Clear PET",
                                                "180–200 ml",
                                                "Approx. 250–280 g honey",
                                                "57 mm mouth references",
                                                "Model-matched PP / PE caps",
                                              ]
                                            : [
                                                `Model ${isBear320 ? "G-05" : "G-41"}`,
                                                "Clear PET",
                                                isBear320 ? "320 ml" : "250 ml",
                                                `Approx. ${isBear320 ? "450 g" : "350 g"} honey`,
                                                "38-400 neck",
                                                "Matched PP flip-top",
                                              ];
  return (
    <>
      <section className={useLatestProductTemplate ? "a71-product-hero" : undefined} id={useLatestProductTemplate ? "product-inquiry" : undefined}>
      <div className={useLatestProductTemplate ? "wrap a71-product-hero-shell" : "wrap"}>
        {!useLatestProductTemplate && (
          <Breadcrumbs
            items={[
              { name: "Products", url: "/products/" },
              { name: p.title, url: `/products/${p.slug}/` },
            ]}
          />
        )}
        <div className={useLatestProductTemplate ? "product-detail product-intro a71-template-hero" : "product-detail product-intro"}>
          <div className="product-intro-visual">
            <ProductGallery slug={p.slug} title={p.title} />
          </div>
          <div className="product-intro-copy">
            {useLatestProductTemplate && (
              <Breadcrumbs
                items={[
                  { name: "Products", url: "/products/" },
                  { name: p.title, url: `/products/${p.slug}/` },
                ]}
              />
            )}
            <p className="meta">
              {useLatestProductTemplate
                ? "Product detail"
                : isClosure
                ? "Wholesale closures for honey packaging"
                : "Wholesale honey packaging"}
            </p>
            <h1>{p.title}</h1>
            {isEnhancedProduct && (
              <h2 className="product-intro-subtitle">{productSubtitle}</h2>
            )}
            <p className="description">{p.description}</p>
            <ul className={useLatestProductTemplate ? "product-highlights a71-keyword-strip" : "product-highlights"} aria-label="Product highlights">
              {isEnhancedProduct ? (
                <>
                  {(isRoundedSquareGlassHoneyJar100
                    ? ["100 mL rounded square glass jar", "Approx. 140 g honey fill", "58 × 77 mm", "Black screw lid"]
                    : isSquareGlassHoneyJar100
                    ? ["100 mL square glass jar", "Approx. 140 g honey fill", "55 × 75 mm", "Black screw lid"]
                    : isSquareGlassHoneyJar80
                    ? ["80 mL square glass jar", "Approx. 110 g honey fill", "51 × 54 mm", "Black screw lid"]
                    : isHexagonalGlassHoneyJar180
                    ? ["180 mL hexagonal glass jar", "Approx. 250 g honey fill", "68 × 86 mm", "Black screw lid"]
                    : isHexagonalGlassHoneyJar100
                    ? ["100 mL hexagonal glass jar", "Approx. 140 g honey fill", "58 × 82 mm", "Black screw lid"]
                    : isHexagonalGlassHoneyJar85
                    ? ["85 mL hexagonal glass jar", "Approx. 120 g honey fill", "55 × 72 mm", "Black screw lid"]
                    : isGlassBeehiveJarRange
                    ? ["Glass beehive honey jars", "Four current capacities", "Custom capacities available", "Black screw lid options"]
                    : isAbsHoneycombBox112
                    ? ["112 mm honeycomb box", "Ivory ABS lower box", "Clear PS snap-on lid", "340 g content reference"]
                    : isPetInvertedHoneyBottle148Restricted
                    ? ["148 mL inverted honey squeeze bottle", "Restricted private mould", "White 38 mm flip-top stand-up cap", "160 mL brimful capacity"]
                    : isPetInvertedHoneyBearBottle168Restricted
                    ? ["168 mL inverted honey bear bottle", "Restricted private mould", "Yellow 37-400 flip-top cap", "180 mL brimful capacity"]
                    : isPetHoneyBottle245OrangeFlipTop
                    ? ["245 mL honey bottle", "Private-mould clear PET", "Orange flip-top dispensing cap", "260 mL brimful capacity"]
                    : isPetHoneyBottle190YellowValve
                    ? ["190 mL honey bottle", "Clear straight-sided PET", "Silicone valve flip-top cap", "200 mL brimful capacity"]
                    : isPetHoneySqueezeBottle250
                    ? ["250 mL honey bottle", "Silicone dispensing cap", "Clear PET", "High-viscosity products"]
                    : isPetHoneySqueezeBottle360
                    ? ["360 mL honey bottle", "Tamper-evident cap", "Clear PET", "Approx. 500 g honey"]
                    : isPetHoneyJar180
                    ? ["180 mL honey jar", "Tamper-evident cap", "Clear PET", "Approx. 250 g honey"]
                    : isPetHoneyBearBottle160
                    ? ["160 mL honey bear bottle", "Flip-top cap", "Clear PET", "Approx. 225 g honey"]
                    : isLdpeHoneySqueezeBottle720
                    ? ["720 mL honey squeeze bottle", "Flip-top cap", "Natural LDPE", "Hot-fill reference"]
                    : isPetInvertedHoneyBottle320
                    ? ["320 mL inverted honey bottle", "Silicone valve cap", "Clear PET", "Approx. 450 g honey"]
                    : isPetInvertedHoneyBottle360
                    ? ["360 mL inverted honey bottle", "Stand-up cap", "Clear PET", "Approx. 500 g honey"]
                    : isPetHoneySqueezeBottle180
                    ? ["180 mL honey squeeze bottle", "Flip-top cap", "Clear PET", "Approx. 250 g honey"]
                    : isPetHoneySqueezeBottle250FlipTop
                    ? ["250 mL honey bear bottle", "Flip-top cap", "Clear PET", "Approx. 350 g honey"]
                    : isPetInvertedHoneyBottle720
                    ? ["720 mL inverted honey bottle", "Tamper-evident cap", "Clear PET", "Approx. 1 kg honey"]
                    : isPetInvertedHoneyBottle355
                    ? ["355 mL inverted honey bottle", "Tamper-evident stand-up cap", "Clear PET", "Approx. 500 g honey"]
                    : isPetHoneySqueezeBottle230
                    ? ["230 mL honey squeeze bottle", "Yellow flip-top cap", "Clear PET", "Approx. 320 g honey"]
                    : isPetHoneySqueezeBottle186
                    ? ["186 mL honey squeeze bottle", "Yellow flip-top cap", "Clear PET", "Approx. 260 g honey"]
                    : isPetHoneySqueezeBottle365
                    ? ["365 mL honey squeeze bottle", "Yellow flip-top cap", "Clear PET", "Approx. 500 g honey"]
                    : isPetHoneySqueezeBottle730
                    ? ["730 mL honey squeeze bottle", "Yellow flip-top cap", "Clear PET", "Approx. 1 kg honey"]
                    : isPetHoneySqueezeBottle290
                    ? ["290 mL honey squeeze bottle", "Silicone valve flip-top cap", "Clear PET", "Approx. 400 g honey"]
                    : isPetHoneySqueezeBottle490
                    ? ["490 mL honey squeeze bottle", "Yellow flip-top cap", "Clear PET", "Approx. 700 g honey"]
                    : isPetHoneySqueezeBottle300Nozzle
                    ? ["300 mL honey squeeze bottle", "White nozzle cap", "Clear PET", "Approx. 420 g honey"]
                    : isMiniPetHoneyBearBottle45
                    ? ["45 mL mini honey bear bottle", "Yellow screw cap", "Clear PET", "Approx. 60 g honey"]
                    : isPetHoneyBearBottle250Spp2051
                    ? ["250 mL honey bear bottle", "Yellow flip-top cap", "Clear PET", "Approx. 350 g honey"]
                    : isPetHoneySqueezeBottle250Valve
                    ? ["250 mL honey squeeze bottle", "Silicone valve cap", "Clear PET", "Approx. 350 g honey"]
                    : isPetHoneySqueezeBottle225Valve
                    ? ["225 mL honey squeeze bottle", "Silicone valve cap", "Clear PET", "Approx. 300 g honey"]
                    : isPetHoneyJar170BrownBlackTamperEvidentCap
                    ? ["170 mL brown PET honey jar", "Black 57 mm tamper-evident cap", "215 mL brimful capacity", "Honey net weight by fill validation"]
                    : isPetHoneyJar170BlackTamperEvidentCap
                    ? ["170 mL clear PET honey jar", "Black 57 mm tamper-evident cap", "215 mL brimful capacity", "Honey net weight by fill validation"]
                    : isPetHoneyJar750WhiteTamperEvidentCap
                    ? ["750 mL clear PET honey jar", "White 82 mm tamper-evident cap", "835 mL brimful capacity", "Honey net weight by fill validation"]
                    : isPetHoneyJar325WhiteTamperEvidentCap
                    ? ["325 mL clear PET honey jar", "White 63-410 tamper-evident cap", "378 mL brimful capacity", "Honey net weight by fill validation"]
                    : isPetHoneySqueezeBottle91YellowValve
                    ? ["91 mL honey squeeze bottle", "Yellow silicone valve flip-top cap", "Clear PET", "Honey net weight by fill validation"]
                    : isPetHoneyJar220GoldScrewLid
                    ? ["220 mL clear PET honey jar", "Gold 57 mm screw lid", "255 mL brimful capacity", "Honey net weight by fill validation"]
                    : isPetHoneyJar498BlackPerforatedCapRestricted
                    ? ["498 mL clear PET honey jar", "Black perforated screw cap", "63 mm finish", "Restricted private mould"]
                    : isPetHoneySqueezeBottle375OrangeNozzle
                    ? ["375 mL honey squeeze bottle", "Orange pointed-nozzle cap", "Clear PET", "Honey net weight by fill validation"]
                    : isPetHoneySqueezeBottle183YellowNozzle
                    ? ["183 mL honey squeeze bottle", "Yellow pointed-nozzle cap", "Clear PET", "Honey net weight by fill validation"]
                    : isPetHoneySqueezeBottle368OrangeNozzle
                    ? ["368 mL honey squeeze bottle", "Orange pointed-nozzle cap", "Clear PET", "Honey net weight by fill validation"]
                    : isPetRoundHoneyJar223WhiteScrewLid
                    ? ["223 mL round honey jar", "White ribbed screw lid", "Clear PET", "Honey net weight by fill validation"]
                    : isPpHoneyBeverageBottle306FlipTopSpout
                    ? ["306 mL honey & beverage bottle", "Flip-top spout cap", "Semi-transparent PP", "Net weight by fill validation"]
                    : isPetMiniHoneyJar78ClampLid
                    ? ["78 mL mini honey jar", "Swing-top clamp lid", "Clear PET", "Honey net weight by fill validation"]
                    : isPeHoneySqueezeBottle346YellowFlipTop
                    ? ["346 mL PE squeeze bottle", "Yellow flip-top dispensing cap", "Semi-transparent PE", "Honey net weight by fill validation"]
                    : isPetInvertedHoneyBottle247GoldValve
                    ? ["247 mL inverted honey bottle", "Gold silicone valve stand-up cap", "Clear PET", "255 mL brimful capacity"]
                    : isPetHoneySqueezeBottle183RedValve
                    ? ["183 mL honey squeeze bottle", "Red silicone valve flip-top cap", "Clear PET", "Approx. 250 g honey"]
                    : isPetHoneySqueezeBottle357PointedNozzle
                    ? ["357 mL honey squeeze bottle", "Yellow pointed-nozzle cap", "Clear PET", "Approx. 500 g honey"]
                    : isPetHoneySqueezeBottle290PointedNozzle
                    ? ["290 mL honey squeeze bottle", "Yellow pointed-nozzle cap", "Clear PET", "Approx. 400 g honey"]
                    : isPetHoneyBottle952Restricted
                    ? ["952 mL honey bottle", "Restricted private mould", "Yellow wide dispensing cap", "Approx. 1.3 kg honey"]
                    : isPetInvertedHoneyBottle730ValveRestricted
                    ? ["730 mL inverted honey bottle", "Restricted private mould", "White silicone valve stand-up cap", "Approx. 1 kg honey"]
                    : isPetInvertedHoneyBottle729Restricted
                    ? ["729 mL inverted honey bottle", "Restricted private mould", "Red stand-up flip-top cap", "Approx. 1 kg honey"]
                    : isPetPigHoneyBottle420Restricted
                    ? ["420 mL pig-shaped honey bottle", "Restricted private mould", "Natural tamper-evident cap", "434 mL brimful capacity"]
                    : isPetHoneySqueezeBottle420Restricted
                    ? ["420 mL honey squeeze bottle", "Restricted private mould", "White T3 valve cap", "Approx. 600 g honey"]
                    : enhancedHighlights).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </>
              ) : (
                <>
                  <li>{p.material}</li>
                  {volumeLabel && <li>{volumeLabel}</li>}
                  {honeyLabel && <li>{honeyLabel}</li>}
                  {!single && <li>{p.variants.length} options</li>}
                </>
              )}
            </ul>
            {useLatestProductTemplate && (
              <div className="a71-spec-badges" aria-label={`${p.model} key specifications`}>
                {enhancedHighlights.slice(0, 2).map((item) => <span key={item}>{item}</span>)}
                <span>{isPetUpsideDownHoneyBottle240WideYellowCap ? "Model-specific bottle and cap fit" : isPetHoneySqueezeBottle640OrangeFlipTop ? "Approx. 189 × 89 × 60 mm" : isPetHoneySqueezeBottle320GreenFlipTop ? "Approx. 45 × 67 × 159 mm" : isPetInvertedHoneyBottle270BlackStandUp ? "Approx. 46 × 59 × 159 mm" : isPetHotHoneyBottle240BlackNozzle ? "Model-specific bottle and cap fit" : isPetInvertedHoneyBottle240YellowStandUp ? "Model-specific bottle and cap fit" : isPetHoneyBearBottle240BlackFlipTop ? "38-400 neck reference" : isPeHoneyJug3kg ? "236 × 159 × 90 mm" : isRoundedSquareGlassHoneyJar100 ? "58 × 77 mm" : isSquareGlassHoneyJar100 ? "55 × 75 mm" : isSquareGlassHoneyJar80 ? "51 × 54 mm" : isHexagonalGlassHoneyJar180 ? "68 × 86 mm" : isHexagonalGlassHoneyJar100 ? "58 × 82 mm" : isHexagonalGlassHoneyJar85 ? "55 × 72 mm" : isGlassBeehiveJarRange ? "54–102 mm diameter range" : isAbsHoneycombBox112 ? "GZ-34 / GZ-9 matched pack" : isPetInvertedHoneyBottle148Restricted ? "38 mm finish reference" : isPetHoneyBottle245OrangeFlipTop ? "40.5 mm outside-diameter reference" : isPetHoneyBottle190YellowValve ? "36.5-400 finish reference" : isPetHoneySqueezeBottle270YellowFlipTop ? "37-400 finish reference" : isPetHoneyBearBottle235YellowFlipTop ? "37-400 finish reference" : isPetHoneyJar183WhiteFlipTop ? "37-400 finish reference" : isPetHoneyJar360BrownBlackTamperEvidentCap ? "63 mm finish reference" : isPetHoneyJar195BlackTamperEvidentCap ? "57 mm finish reference" : isPetHoneyBottle500TamperEvidentSpout ? "37 mm finish reference" : isPetHoneySqueezeBottle320YellowFlipTop ? "37-400 cap-family reference" : isPetHoneySqueezeBottle356YellowFlipTop || isPetHoneySqueezeBottle369YellowFlipTop || isPetHoneySqueezeBottle175YellowFlipTop ? "37-400 neck" : isPetInvertedHoneyBottle225GoldValve ? "28 mm finish reference" : isPetHoneySqueezeBottle283WhiteFlipTop ? "37-400 neck" : isPetInvertedHoneyBottle356WhiteFlipTop ? "37-400 neck" : isPetHoneyJar353BrownTwoPieceCap ? "60 mm neck reference" : isPetHoneySqueezeBottle257BlackFlipTop ? "38-400 neck" : isPetHoneySqueezeBottle264YellowSiliconeValve ? "31-400 neck" : isPetInvertedHoneyBottle354YellowStandUpCap ? "26 mm finish reference" : isRibbed180 ? "31-400 neck" : isPetHoneyJar170BrownBlackTamperEvidentCap || isPetHoneyJar170BlackTamperEvidentCap ? "57 mm neck reference" : isPetHoneyJar750WhiteTamperEvidentCap ? "82 mm neck reference" : isPetHoneyJar325WhiteTamperEvidentCap ? "63-410 neck" : isPetHoneySqueezeBottle91YellowValve ? "32 mm finish reference" : isPetHoneyJar498BlackPerforatedCapRestricted ? "63 mm finish reference" : isPetHoneySqueezeBottle375OrangeNozzle ? "41-410 neck" : isPetHoneySqueezeBottle183YellowNozzle ? "33 mm neck reference" : isPetHoneySqueezeBottle368OrangeNozzle ? "41-410 neck" : isPetRoundHoneyJar223WhiteScrewLid ? "57-410 neck" : isPpHoneyBeverageBottle306FlipTopSpout ? "38 mm finish reference" : isPetMiniHoneyJar78ClampLid ? "45 mm finish reference" : isPeHoneySqueezeBottle346YellowFlipTop ? "31-400 neck" : isPetInvertedHoneyBottle247GoldValve ? "28 mm finish reference" : isPetHoneySqueezeBottle183RedValve ? "42-400 neck" : isPetHoneySqueezeBottle357PointedNozzle ? "38 mm finish reference" : isPetHoneySqueezeBottle290PointedNozzle ? "30 mm finish reference" : isPetHoneyBottle952Restricted ? "62 mm finish reference" : isPetInvertedHoneyBottle729Restricted || isPetInvertedHoneyBottle730ValveRestricted ? "42 mm finish reference" : isPetPigHoneyBottle420Restricted ? "38 mm finish reference" : isPetHoneySqueezeBottle420Restricted ? "37 mm finish reference" : isMiniPetHoneyBearBottle45 ? "24-410 reference" : isPetHoneyBearBottle250Spp2051 || isPetHoneySqueezeBottle250Valve || isPetHoneySqueezeBottle225Valve ? "38-400 neck" : isPetHoneySqueezeBottle250 ? "41-400 neck" : isPetHoneySqueezeBottle360 ? "38-410 neck" : isPetHoneySqueezeBottle290 ? "38 mm closure reference" : isPetHoneySqueezeBottle490 || isPetHoneySqueezeBottle300Nozzle ? "38-400 neck" : isPetInvertedHoneyBottle320 ? "28-400 neck" : isPetInvertedHoneyBottle360 || isPetInvertedHoneyBottle355 || isOvalInverted360 ? "28 mm neck reference" : isPetHoneySqueezeBottle230 || isPetHoneySqueezeBottle186 || isPetHoneySqueezeBottle365 || isPetHoneySqueezeBottle730 || isPetHoneyBearBottle160 || isLdpeHoneySqueezeBottle720 || isPetHoneySqueezeBottle180 || isPetHoneySqueezeBottle250FlipTop || isPetInvertedHoneyBottle720 ? "37-400 neck" : "57 mm neck"}</span>
                <span>{isPetUpsideDownHoneyBottle240WideYellowCap || isPetHoneySqueezeBottle640OrangeFlipTop || isPetHoneySqueezeBottle320GreenFlipTop || isPetInvertedHoneyBottle270BlackStandUp || isPetHotHoneyBottle240BlackNozzle || isPetInvertedHoneyBottle240YellowStandUp || isPetHoneyBearBottle240BlackFlipTop || isPeHoneyJug3kg || isRoundedSquareGlassHoneyJar100 || isSquareGlassHoneyJar100 || isSquareGlassHoneyJar80 || isHexagonalGlassHoneyJar180 || isHexagonalGlassHoneyJar100 || isHexagonalGlassHoneyJar85 || isGlassBeehiveJarRange ? "MOQ confirmed with quote" : isAbsHoneycombBox112 ? "MOQ 5,000 pieces" : isPetHoneyBottle245OrangeFlipTop ? "MOQ 5,000 pieces" : isPetHoneyBottle190YellowValve ? "MOQ 5,000 pieces" : isPetHoneySqueezeBottle368OrangeNozzle || isPpHoneyBeverageBottle306FlipTopSpout || isPetMiniHoneyJar78ClampLid || isPeHoneySqueezeBottle346YellowFlipTop ? "MOQ confirmed with quote" : isPetHoneyJar498BlackPerforatedCapRestricted || isLdpeHoneySqueezeBottle720 || isPetInvertedHoneyBottle360 || isPetInvertedHoneyBottle720 || isPetInvertedHoneyBottle355 || isPetHoneySqueezeBottle420Restricted || isPetInvertedHoneyBottle729Restricted || isPetInvertedHoneyBottle730ValveRestricted || isPetHoneyBottle952Restricted ? "Confirm availability" : "MOQ 5,000 sets"}</span>
              </div>
            )}
            {!useLatestProductTemplate && <a className="text-link full-spec-link" href="#specifications">
              {isClosure
                ? "View compatibility details"
                : single
                  ? "View full specifications"
                  : "Compare sizes & specifications"}{" "}
              ↓
            </a>}
            {isBrownPetHoneyBottle720OrangeTamperEvident ? (
              <Inquiry
                product={p.title}
                source="720 mL brown PET orange tamper-evident honey bottle product detail"
                compact
                lazy
              />
            ) : isPetInvertedHoneyBottle360WideYellowFlipTop ? (
              <Inquiry
                product={p.title}
                source="360 mL wide-yellow-cap inverted honey bottle product detail"
                compact
                lazy
              />
            ) : isPetHoneySqueezeBottle155YellowTwistNozzle ? (
              <Inquiry
                product={p.title}
                source="155 mL yellow twist-nozzle honey squeeze bottle product detail"
                compact
                lazy
              />
            ) : isPetInvertedHoneyBottle285WideYellowCap ? (
              <Inquiry
                product={p.title}
                source="285 mL wide-yellow-cap inverted honey bottle product detail"
                compact
                lazy
              />
            ) : isPetHoneySqueezeBottle265YellowTwistNozzle ? (
              <Inquiry
                product={p.title}
                source="265 mL yellow twist-nozzle honey squeeze bottle product detail"
                compact
                lazy
              />
            ) : isPetUpsideDownHoneyBottle240WideYellowCap ? (
              <Inquiry
                product={p.title}
                source="240 mL wide-yellow-cap upside-down honey bottle product detail"
                compact
                lazy
              />
            ) : isPetHoneySqueezeBottle640OrangeFlipTop ? (
              <Inquiry
                product={p.title}
                source="640 mL orange-cap honey squeeze bottle product detail"
                compact
                lazy
              />
            ) : isPetHoneySqueezeBottle320GreenFlipTop ? (
              <Inquiry
                product={p.title}
                source="320 mL green-cap honey squeeze bottle product detail"
                compact
                lazy
              />
            ) : isPetInvertedHoneyBottle270BlackStandUp ? (
              <Inquiry
                product={p.title}
                source="270 mL black-cap inverted honey bottle product detail"
                compact
                lazy
              />
            ) : isPetHotHoneyBottle240BlackNozzle ? (
              <Inquiry
                product={p.title}
                source="240 mL black-nozzle hot honey bottle product detail"
                compact
                lazy
              />
            ) : isPetInvertedHoneyBottle240YellowStandUp ? (
              <Inquiry
                product={p.title}
                source="240 mL yellow-cap inverted honey bottle product detail"
                compact
                lazy
              />
            ) : isPetHoneyBearBottle240BlackFlipTop ? (
              <Inquiry
                product={p.title}
                source="240 mL black-cap honey bear bottle product detail"
                compact
                lazy
              />
            ) : isAbsHoneycombBox112 ? (
              <Inquiry product={p.title} source="H-07 honeycomb box product detail" compact lazy />
            ) : isPetInvertedHoneyBottle148Restricted ? (
              <Inquiry product={p.title} source="YGS-SPP2859 restricted product detail" compact lazy />
            ) : isPetInvertedHoneyBearBottle168Restricted ? (
              <Inquiry product={p.title} source="YGS-SPP2849 restricted product detail" compact lazy />
            ) : isPetHoneyBottle245OrangeFlipTop ? (
              <Inquiry product={p.title} source="YGS-SPP2644 product detail" compact lazy />
            ) : isPetHoneyBottle190YellowValve ? (
              <Inquiry product={p.title} source="YGS-SPP2618 product detail" compact lazy />
            ) : isPetPigHoneyBottle420Restricted ? (
              <Inquiry product={p.title} source="YGS-SPP2593 restricted product detail" compact lazy />
            ) : isPetHoneySqueezeBottle270YellowFlipTop ? (
              <Inquiry product={p.title} source="YGS-SPP2390 product detail" compact lazy />
            ) : isPetHoneyBearBottle235YellowFlipTop ? (
              <Inquiry product={p.title} source="YGS-SPP2286 product detail" compact lazy />
            ) : useLatestProductTemplate ? (
              isPetHoneyJar183WhiteFlipTop || isPetHoneyJar195BlackTamperEvidentCap || isPetHoneyJar170BrownBlackTamperEvidentCap || isPetHoneyJar170BlackTamperEvidentCap || isPetHoneyJar750WhiteTamperEvidentCap || isPetHoneyJar325WhiteTamperEvidentCap || isPetHoneySqueezeBottle91YellowValve || isPetHoneyJar220GoldScrewLid ? (
                <Inquiry product={p.title} source={isPetHoneyJar183WhiteFlipTop ? "YGS-SPP1988 product detail" : isPetHoneyJar360BrownBlackTamperEvidentCap ? "YGS-SPP1968-Z product detail" : isPetHoneyJar195BlackTamperEvidentCap ? "YGS-SPP1967 product detail" : isPetHoneyJar170BrownBlackTamperEvidentCap ? "FD-99Z product detail" : isPetHoneyJar170BlackTamperEvidentCap ? "FD-99 product detail" : isPetHoneyJar750WhiteTamperEvidentCap ? "FD-98 product detail" : isPetHoneyJar325WhiteTamperEvidentCap ? "FD-85 product detail" : isPetHoneySqueezeBottle91YellowValve ? "F-003 product detail" : "AD-4 product detail"} compact lazy />
              ) : isPetHoneyJar498BlackPerforatedCapRestricted || isPetHoneySqueezeBottle375OrangeNozzle || isPetHoneySqueezeBottle183YellowNozzle || isPetHoneySqueezeBottle368OrangeNozzle || isOvalInverted360 || isPetInvertedHoneyBottle355 || isPetHoneySqueezeBottle230 || isPetHoneySqueezeBottle186 || isPetHoneySqueezeBottle365 || isPetHoneySqueezeBottle730 || isPetHoneySqueezeBottle290 || isPetHoneySqueezeBottle490 || isPetHoneySqueezeBottle300Nozzle || isMiniPetHoneyBearBottle45 || isPetHoneyBearBottle250Spp2051 || isPetHoneySqueezeBottle250Valve || isPetHoneySqueezeBottle225Valve || isPetHoneySqueezeBottle420Restricted || isPetInvertedHoneyBottle729Restricted || isPetInvertedHoneyBottle730ValveRestricted || isPetHoneyBottle952Restricted || isPetHoneySqueezeBottle290PointedNozzle || isPetHoneySqueezeBottle357PointedNozzle || isPetHoneySqueezeBottle183RedValve || isPetInvertedHoneyBottle247GoldValve || isPeHoneySqueezeBottle346YellowFlipTop || isPetMiniHoneyJar78ClampLid || isPpHoneyBeverageBottle306FlipTopSpout || isPetRoundHoneyJar223WhiteScrewLid ? (
                <Inquiry product={p.title} source={isPetHoneyJar498BlackPerforatedCapRestricted ? "AD-10 restricted product detail" : isPetHoneySqueezeBottle375OrangeNozzle ? "A54 product detail" : isPetHoneySqueezeBottle183YellowNozzle ? "A52 product detail" : isPetHoneySqueezeBottle368OrangeNozzle ? "A51 product detail" : isPetRoundHoneyJar223WhiteScrewLid ? "A42-1 product detail" : isPpHoneyBeverageBottle306FlipTopSpout ? "YGS-SPP1712 product detail" : isPetMiniHoneyJar78ClampLid ? "YGS-SPP1642 product detail" : isPeHoneySqueezeBottle346YellowFlipTop ? "YGS-SPP1468 product detail" : isPetInvertedHoneyBottle247GoldValve ? "YGS-SPP1230 product detail" : isPetHoneySqueezeBottle183RedValve ? "A72 product detail" : isPetHoneySqueezeBottle357PointedNozzle ? "A53 product detail" : isPetHoneySqueezeBottle290PointedNozzle ? "A26 product detail" : isPetHoneyBottle952Restricted ? "KH-2 restricted product detail" : isPetInvertedHoneyBottle730ValveRestricted ? "G-113 restricted product detail" : isPetInvertedHoneyBottle729Restricted ? "G-107 restricted product detail" : isPetHoneySqueezeBottle420Restricted ? "YGS-SPP2848 restricted product detail" : isPetHoneySqueezeBottle225Valve ? "YGS-SPP2827 product detail" : isPetHoneySqueezeBottle250Valve ? "YGS-SPP2279 product detail" : isPetHoneyBearBottle250Spp2051 ? "YGS-SPP2051 product detail" : isMiniPetHoneyBearBottle45 ? "YGS-SPP1651 product detail" : isPetHoneySqueezeBottle300Nozzle ? "YGS-SPP0819 product detail" : isPetHoneySqueezeBottle490 ? "YGS-SPP0519 product detail" : isPetHoneySqueezeBottle290 ? "GF-037 product detail" : isPetHoneySqueezeBottle730 ? "GF-019 product detail" : isPetHoneySqueezeBottle365 ? "GF-018 product detail" : isPetHoneySqueezeBottle186 ? "G-017 product detail" : isPetHoneySqueezeBottle230 ? "G-41 230 mL product detail" : isPetInvertedHoneyBottle355 ? "G-35 product detail" : "G-12 product detail"} compact lazy />
              ) : (
                <div className="a71-hero-inquiry">
                  <Link className="button" href={`/contact/?product=${encodeURIComponent(p.title)}`}>{isLdpeHoneySqueezeBottle720 || isPetInvertedHoneyBottle360 ? "Check Availability" : "Request a Quote"}</Link>
                  <p>{isPetHoneyBearBottle240BlackFlipTop ? "Ask us for a bear bottle sample to check your label and cap fit. Include your order quantity and destination for pricing." : isPeHoneyJug3kg ? "Need a sample for a pouring or filling trial? Tell us how many jugs you need and where to send them. We’ll confirm pricing and sample availability." : isLdpeHoneySqueezeBottle720 || isPetInvertedHoneyBottle360 ? "This private-mould model is not a standard open-sale item. Tell us your application and we can confirm access or suggest a comparable open-sale bottle." : isRoundedSquareGlassHoneyJar100 || isSquareGlassHoneyJar100 || isSquareGlassHoneyJar80 || isHexagonalGlassHoneyJar180 || isHexagonalGlassHoneyJar100 ? "Ask us for a jar and lid sample to test with your honey. Include your target fill weight and order quantity so we can quote the right size." : isHexagonalGlassHoneyJar85 ? "Tell us your product, target fill, quantity, lid and sealing requirements, label plan and destination. We will prepare the glass jar options and quotation." : isGlassBeehiveJarRange ? "Tell us your preferred existing capacity or required custom capacity, target honey fill, quantity, lid and sealing requirements, label plan and destination. We will prepare the glass jar options and quotation." : <>Include your target fill, quantity, cap colour, decoration and destination so we can confirm the complete {p.model} pack.</>}</p>
                </div>
              )
            ) : (
              <Inquiry product={p.title} source="Product detail" compact lazy />
            )}
          </div>
        </div>
      </div>
      </section>
      {isEnhancedProduct ? (
        <>
          {!useLatestProductTemplate && <nav
            className="product-section-nav wrap"
            aria-label="Product details"
          >
            <a href="#overview">Overview</a>
            <a href="#specifications">Specifications</a>
            <a href="#application">Applications</a>
            <a href="#product-quality">Why Gracepack</a>
            <a href="#ordering">FAQ</a>
          </nav>}
          {isBrownPetHoneyBottle720OrangeTamperEvident ? (
            <BrownPetHoneyBottle720OrangeTamperEvidentFlipTopDetail />
          ) : isPetInvertedHoneyBottle360WideYellowFlipTop ? (
            <PetInvertedHoneyBottle360WideYellowFlipTopDetail />
          ) : isPetHoneySqueezeBottle155YellowTwistNozzle ? (
            <PetHoneySqueezeBottle155YellowTwistNozzleDetail />
          ) : isPetInvertedHoneyBottle285WideYellowCap ? (
            <PetInvertedHoneyBottle285WideYellowCapDetail />
          ) : isPetHoneySqueezeBottle265YellowTwistNozzle ? (
            <PetHoneySqueezeBottle265YellowTwistNozzleDetail />
          ) : isPetUpsideDownHoneyBottle240WideYellowCap ? (
            <PetUpsideDownHoneyBottle240WideYellowCapDetail />
          ) : isPetHoneySqueezeBottle640OrangeFlipTop ? (
            <PetHoneySqueezeBottle640OrangeFlipTopDetail />
          ) : isPetHoneySqueezeBottle320GreenFlipTop ? (
            <PetHoneySqueezeBottle320GreenFlipTopDetail />
          ) : isPetInvertedHoneyBottle270BlackStandUp ? (
            <PetInvertedHoneyBottle270BlackStandUpCapDetail />
          ) : isPetHotHoneyBottle240BlackNozzle ? (
            <PetHotHoneyBottle240BlackNozzleCapDetail />
          ) : isPetInvertedHoneyBottle240YellowStandUp ? (
            <PetInvertedHoneyBottle240YellowStandUpCapDetail />
          ) : isPetHoneyBearBottle240BlackFlipTop ? (
            <PetHoneyBearBottle240BlackFlipTopDetail />
          ) : isPeHoneyJug3kg ? (
            <PeHoneyJug3kgDetail />
          ) : isRoundedSquareGlassHoneyJar100 ? (
            <RoundedSquareGlassHoneyJar100Detail />
          ) : isSquareGlassHoneyJar100 ? (
            <SquareGlassHoneyJar100Detail />
          ) : isSquareGlassHoneyJar80 ? (
            <SquareGlassHoneyJar80Detail />
          ) : isHexagonalGlassHoneyJar180 ? (
            <HexagonalGlassHoneyJar180Detail />
          ) : isHexagonalGlassHoneyJar100 ? (
            <HexagonalGlassHoneyJar100Detail />
          ) : isHexagonalGlassHoneyJar85 ? (
            <HexagonalGlassHoneyJar85Detail />
          ) : isGlassBeehiveJarRange ? (
            <GlassBeehiveHoneyJarRangeDetail />
          ) : isAbsHoneycombBox112 ? (
            <AbsHoneycombBox112Detail />
          ) : isPetInvertedHoneyBottle148Restricted ? (
            <PetInvertedHoneyBottle148RestrictedDetail />
          ) : isPetInvertedHoneyBearBottle168Restricted ? (
            <PetInvertedHoneyBearBottle168RestrictedDetail />
          ) : isPetHoneyBottle245OrangeFlipTop ? (
            <PetHoneyBottle245OrangeFlipTopDetail />
          ) : isPetHoneyBottle190YellowValve ? (
            <PetHoneyBottle190YellowValveCapDetail />
          ) : isAluminumScrewCapSeries ? (
            <AluminumScrewCapsHoneyJarsDetail />
          ) : isMetalTwistOffLidSeries ? (
            <MetalTwistOffHoneyJarLidsDetail />
          ) : isPlasticScrewCapSeries ? (
            <PlasticScrewCapsHoneyJarsDetail />
          ) : isInvertedValveCapSeries ? (
            <InvertedHoneyBottleValveCapsDetail />
          ) : isPointedNozzleCapSeries ? (
            <PointedNozzleHoneyCapsDetail />
          ) : isFlipTopCapSeries ? (
            <FlipTopHoneyBottleCapsDetail />
          ) : isOvalPetBottleSeries ? (
            <OvalPetHoneyBottlesDetail />
          ) : isPetHoneyBottle360 ? (
            <PetHoneyBottle360Detail />
          ) : isPetHoneySqueezeBottle250 ? (
            <PetHoneySqueezeBottle250Detail />
          ) : isPetHoneySqueezeBottle360 ? (
            <PetHoneySqueezeBottle360Detail />
          ) : isPetHoneyJar180 ? (
            <PetHoneyJar180Detail />
          ) : isPetHoneyBearBottle160 ? (
            <PetHoneyBearBottle160Detail />
          ) : isLdpeHoneySqueezeBottle720 ? (
            <LdpeHoneySqueezeBottle720Detail />
          ) : isPetInvertedHoneyBottle320 ? (
            <PetInvertedHoneyBottle320Detail />
          ) : isPetInvertedHoneyBottle360 ? (
            <PetInvertedHoneyBottle360Detail />
          ) : isPetHoneySqueezeBottle180 ? (
            <PetHoneySqueezeBottle180Detail />
          ) : isPetHoneySqueezeBottle250FlipTop ? (
            <PetHoneySqueezeBottle250FlipTopDetail />
          ) : isPetInvertedHoneyBottle720 ? (
            <PetInvertedHoneyBottle720Detail />
          ) : isPetInvertedHoneyBottle355 ? (
            <PetInvertedHoneyBottle355Detail />
          ) : isPetHoneySqueezeBottle230 ? (
            <PetHoneySqueezeBottle230Detail />
          ) : isPetHoneySqueezeBottle186 ? (
            <PetHoneySqueezeBottle186Detail />
          ) : isPetHoneySqueezeBottle365 ? (
            <PetHoneySqueezeBottle365Detail />
          ) : isPetHoneySqueezeBottle730 ? (
            <PetHoneySqueezeBottle730Detail />
          ) : isPetHoneySqueezeBottle290 ? (
            <PetHoneySqueezeBottle290Detail />
          ) : isPetHoneySqueezeBottle490 ? (
            <PetHoneySqueezeBottle490Detail />
          ) : isPetHoneySqueezeBottle300Nozzle ? (
            <PetHoneySqueezeBottle300NozzleDetail />
          ) : isMiniPetHoneyBearBottle45 ? (
            <MiniPetHoneyBearBottle45Detail />
          ) : isPetHoneyBearBottle250Spp2051 ? (
            <PetHoneyBearBottle250Spp2051Detail />
          ) : isPetHoneySqueezeBottle250Valve ? (
            <PetHoneySqueezeBottle250ValveDetail />
          ) : isPetHoneySqueezeBottle225Valve ? (
            <PetHoneySqueezeBottle225ValveDetail />
          ) : isPetPigHoneyBottle420Restricted ? (
            <PetPigHoneyBottle420RestrictedDetail />
          ) : isPetHoneySqueezeBottle420Restricted ? (
            <PetHoneySqueezeBottle420RestrictedDetail />
          ) : isPetInvertedHoneyBottle729Restricted ? (
            <PetInvertedHoneyBottle729RestrictedDetail />
          ) : isPetInvertedHoneyBottle730ValveRestricted ? (
            <PetInvertedHoneyBottle730ValveRestrictedDetail />
          ) : isPetHoneySqueezeBottle270YellowFlipTop ? (
            <PetHoneySqueezeBottle270YellowFlipTopDetail />
          ) : isPetHoneyBearBottle235YellowFlipTop ? (
            <PetHoneyBearBottle235YellowFlipTopDetail />
          ) : isPetHoneyJar183WhiteFlipTop ? (
            <PetHoneyJar183WhiteFlipTopDetail />
          ) : isPetHoneyJar360BrownBlackTamperEvidentCap ? (
            <PetHoneyJar360BrownBlackTamperEvidentCapDetail />
          ) : isPetHoneyJar195BlackTamperEvidentCap ? (
            <PetHoneyJar195BlackTamperEvidentCapDetail />
          ) : isPetHoneyBottle500TamperEvidentSpout ? (
            <PetHoneyBottle500TamperEvidentSpoutDetail />
          ) : isPetHoneySqueezeBottle320YellowFlipTop ? (
            <PetHoneySqueezeBottle320YellowFlipTopDetail />
          ) : isPetHoneySqueezeBottle356YellowFlipTop ? (
            <PetHoneySqueezeBottle356YellowFlipTopDetail />
          ) : isPetHoneySqueezeBottle369YellowFlipTop ? (
            <PetHoneySqueezeBottle369YellowFlipTopDetail />
          ) : isPetHoneySqueezeBottle175YellowFlipTop ? (
            <PetHoneySqueezeBottle175YellowFlipTopDetail />
          ) : isPetInvertedHoneyBottle225GoldValve ? (
            <PetInvertedHoneyBottle225GoldValveDetail />
          ) : isPetHoneySqueezeBottle283WhiteFlipTop ? (
            <PetHoneySqueezeBottle283WhiteFlipTopDetail />
          ) : isPetInvertedHoneyBottle356WhiteFlipTop ? (
            <PetInvertedHoneyBottle356WhiteFlipTopDetail />
          ) : isPetHoneyJar353BrownTwoPieceCap ? (
            <PetHoneyJar353BrownTwoPieceCapDetail />
          ) : isPetHoneySqueezeBottle257BlackFlipTop ? (
            <PetHoneySqueezeBottle257BlackFlipTopDetail />
          ) : isPetHoneySqueezeBottle264YellowSiliconeValve ? (
            <PetHoneySqueezeBottle264YellowSiliconeValveDetail />
          ) : isPetInvertedHoneyBottle354YellowStandUpCap ? (
            <PetInvertedHoneyBottle354YellowStandUpCapDetail />
          ) : isPetHoneyJar170BrownBlackTamperEvidentCap ? (
            <PetHoneyJar170BrownBlackTamperEvidentCapDetail />
          ) : isPetHoneyJar170BlackTamperEvidentCap ? (
            <PetHoneyJar170BlackTamperEvidentCapDetail />
          ) : isPetHoneyJar750WhiteTamperEvidentCap ? (
            <PetHoneyJar750WhiteTamperEvidentCapDetail />
          ) : isPetHoneyJar325WhiteTamperEvidentCap ? (
            <PetHoneyJar325WhiteTamperEvidentCapDetail />
          ) : isPetHoneySqueezeBottle91YellowValve ? (
            <PetHoneySqueezeBottle91YellowValveDetail />
          ) : isPetHoneyJar220GoldScrewLid ? (
            <PetHoneyJar220GoldScrewLidDetail />
          ) : isPetHoneyJar498BlackPerforatedCapRestricted ? (
            <PetHoneyJar498BlackPerforatedCapRestrictedDetail />
          ) : isPetHoneySqueezeBottle375OrangeNozzle ? (
            <PetHoneySqueezeBottle375OrangeNozzleDetail />
          ) : isPetHoneySqueezeBottle183YellowNozzle ? (
            <PetHoneySqueezeBottle183YellowNozzleDetail />
          ) : isPetHoneySqueezeBottle368OrangeNozzle ? (
            <PetHoneySqueezeBottle368OrangeNozzleDetail />
          ) : isPetRoundHoneyJar223WhiteScrewLid ? (
            <PetRoundHoneyJar223WhiteScrewLidDetail />
          ) : isPpHoneyBeverageBottle306FlipTopSpout ? (
            <PpHoneyBeverageBottle306FlipTopSpoutDetail />
          ) : isPetMiniHoneyJar78ClampLid ? (
            <PetMiniHoneyJar78ClampLidDetail />
          ) : isPeHoneySqueezeBottle346YellowFlipTop ? (
            <PeHoneySqueezeBottle346YellowFlipTopDetail />
          ) : isPetInvertedHoneyBottle247GoldValve ? (
            <PetInvertedHoneyBottle247GoldValveDetail />
          ) : isPetHoneySqueezeBottle183RedValve ? (
            <PetHoneySqueezeBottle183RedValveDetail />
          ) : isPetHoneySqueezeBottle357PointedNozzle ? (
            <PetHoneySqueezeBottle357PointedNozzleDetail />
          ) : isPetHoneySqueezeBottle290PointedNozzle ? (
            <PetHoneySqueezeBottle290PointedNozzleDetail />
          ) : isPetHoneyBottle952Restricted ? (
            <PetHoneyBottle952RestrictedDetail />
          ) : isMiniGlassJarShapes ? (
            <MiniGlassHoneyJarShapesDetail />
          ) : isRoundPetJarSeries ? (
            <RoundPetHoneyJarsDetail />
          ) : isAluminiumCapPetJarSeries ? (
            <AluminiumCapPetHoneyJarsDetail />
          ) : isScrewCapPetJarSeries ? (
            <ScrewCapPetHoneyJarsDetail />
          ) : isWideMouthJarShapes ? (
            <WideMouthPetHoneyJarShapesDetail />
          ) : isMiniPetNozzleSeries ? (
            <MiniPetNozzleBottlesDetail />
          ) : isBear175 ? (
            <BearBottle175Detail />
          ) : isBear320 ? (
            <BearBottle320Detail />
          ) : isBear250 ? (
            <BearBottle250Detail />
          ) : isBearOptions ? (
            <PetHoneyBearBottleOptionsDetail />
          ) : isPointedCapSeries ? (
            <PointedCapHoneyBottlesDetail />
          ) : isTallPetSeries ? (
            <TallPetHoneyBottlesDetail />
          ) : isFlatProfileSeries ? (
            <FlatProfilePetHoneyBottlesDetail />
          ) : isRibbedWideMouthJarSeries ? (
            <RibbedWideMouthPetHoneyJarsDetail />
          ) : isRibbed180 ? (
            <RibbedBottle180Detail />
          ) : isHexagon360 ? (
            <HexagonBottle360Detail />
          ) : isWideMouth370 ? (
            <WideMouthJar370Detail />
          ) : isMiniGlass25 ? (
            <MiniGlassJar25Detail />
          ) : isHexagonGlassSeries ? (
            <HexagonGlassJarSeriesDetail />
          ) : isBeehiveGlassSeries ? (
            <BeehiveGlassJarSeriesDetail />
          ) : isCylindricalNozzleSeries ? (
            <CylindricalNozzleBottleSeriesDetail />
          ) : isRibbedPetSeries ? (
            <RibbedPetHoneyBottleSeriesDetail />
          ) : isCompactInvertedSeries ? (
            <CompactInvertedHoneyBottleSeriesDetail />
          ) : isOvalInverted360 ? (
            <OvalInvertedHoneyBottle360Detail />
          ) : isHandledJarSeries ? (
            <HoneyJarsWithHandlesDetail />
          ) : isSmallWideMouthJarSeries ? (
            <SmallWideMouthHoneyJarsDetail />
          ) : (
            <SquarePetHoneyJarsDetail />
          )}
        </>
      ) : (
        <>
          <nav
            className="product-section-nav wrap"
            aria-label="Product details"
          >
            <a href="#specifications">
              {isClosure ? "Compatibility" : "Specifications"}
            </a>
            <a href="#application">
              {isClosure ? "Application & fit" : "Application & filling"}
            </a>
            <a href="#ordering">Customization & orders</a>
            <a href="#product-quality">Quality & reports</a>
          </nav>
          <ProductSpecifications product={p} />
          <ProductOrderDetails product={p} />
          <section className="section">
            <div className="wrap split">
              <div>
                <h2>Product Questions & Ordering</h2>
                <p>
                  Answers about {p.title}, samples and quotation requirements.
                </p>
              </div>
              <FAQ
                items={[
                  [copy.question, copy.answer],
                  ["What should I send for a quotation?", quotePrompt],
                ]}
              />
            </div>
          </section>
          <section className="section soft">
            <div className="wrap">
              <h2>Related Honey Packaging</h2>
              <ProductGrid items={others} />
              <div className="category-links">
                {categories
                  .filter((c) => p.categories.includes(c.id))
                  .map((c) => (
                    <Link key={c.id} href={`/${c.slug}/`}>
                      {c.title} ↗
                    </Link>
                  ))}
              </div>
            </div>
          </section>
        </>
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.title,
          ...(isPetUpsideDownHoneyBottle240WideYellowCap || isPetHoneySqueezeBottle640OrangeFlipTop || isPetHoneySqueezeBottle320GreenFlipTop || isPetInvertedHoneyBottle270BlackStandUp || isPetHotHoneyBottle240BlackNozzle || isPetInvertedHoneyBottle240YellowStandUp || isPetHoneyBearBottle240BlackFlipTop || isPeHoneyJug3kg ? {} : { sku: p.model, mpn: p.model }),
          description: p.description,
          material: p.material,
          image: (isPetUpsideDownHoneyBottle240WideYellowCap || isPetHoneySqueezeBottle640OrangeFlipTop || isPetHoneySqueezeBottle320GreenFlipTop || isPetInvertedHoneyBottle270BlackStandUp || isPetHotHoneyBottle240BlackNozzle || isPetInvertedHoneyBottle240YellowStandUp || isPetHoneyBearBottle240BlackFlipTop ? ["full", "application"] : isPeHoneyJug3kg ? ["full", "closure", "body", "cap"] : isRoundedSquareGlassHoneyJar100 || isSquareGlassHoneyJar100 || isSquareGlassHoneyJar80 || isHexagonalGlassHoneyJar180 || isHexagonalGlassHoneyJar100 || isHexagonalGlassHoneyJar85 ? ["full", "application"] : isGlassBeehiveJarRange ? ["full", "body", "application"] : useLatestProductTemplate ? ["full", "closure", "application"] : ["full", "closure", "body", "application"]).map(
            (view) => siteUrl + `/assets/honey-gallery/${p.slug}/${view}.webp`,
          ),
          url: siteUrl + `/products/${p.slug}/`,
          brand: { "@type": "Brand", name: "Gracepack" },
          additionalProperty: properties,
        }}
      />
    </>
  );
}
