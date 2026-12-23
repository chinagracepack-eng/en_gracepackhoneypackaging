'use client';

import {useState} from 'react';
import {responsiveImageSet} from './Common';

const containerViews = [
  {key:'full',label:'Full view',detail:'full container view'},
  {key:'closure',label:'Closure detail',detail:'cap and shoulder detail'},
  {key:'body',label:'Body detail',detail:'container body and label area detail'},
  {key:'application',label:'In use',detail:'honey packaging application'}
];

const closureViews = [
  {key:'full',label:'Product family',detail:'closure family view'},
  {key:'closure',label:'Top & side',detail:'top and side detail'},
  {key:'body',label:'Thread & liner',detail:'thread, liner or valve detail'},
  {key:'application',label:'Compatible pack',detail:'compatible honey packaging application'}
];

const closureProducts = new Set([
  'flip-top-honey-bottle-caps','pointed-nozzle-honey-caps','inverted-honey-bottle-valve-caps',
  'plastic-screw-caps-for-honey-jars','metal-twist-off-honey-jar-lids','aluminum-screw-caps-for-honey-jars'
]);

export default function ProductGallery({slug,title}:{slug:string;title:string}) {
  const isClosure=closureProducts.has(slug);
  const isA71=slug==='250ml-pet-honey-squeeze-bottle';
  const isF001=slug==='360ml-pet-honey-squeeze-bottle-tamper-evident-cap';
  const isFD95=slug==='180ml-pet-honey-jar-tamper-evident-cap';
  const isG02=slug==='160ml-pet-honey-bear-bottle-flip-top-cap';
  const isG09=slug==='720ml-ldpe-honey-squeeze-bottle-flip-top-cap';
  const isG104=slug==='320ml-pet-inverted-honey-squeeze-bottle-valve-cap';
  const isG105=slug==='360ml-pet-inverted-honey-squeeze-bottle-stand-up-cap';
  const isG109=slug==='180ml-pet-honey-squeeze-bottle-flip-top-cap';
  const isG111=slug==='250ml-pet-honey-bear-bottle-flip-top-cap';
  const isG112=slug==='720ml-pet-inverted-honey-bottle-tamper-evident-cap';
  const isG12=slug==='oval-inverted-honey-bottle';
  const isG35=slug==='355ml-pet-inverted-honey-bottle-tamper-evident-stand-up-cap';
  const isG41_230=slug==='230ml-pet-honey-squeeze-bottle-flip-top-cap';
  const isG017=slug==='186ml-pet-honey-squeeze-bottle-flip-top-cap';
  const isGF018=slug==='365ml-pet-honey-squeeze-bottle-flip-top-cap';
  const isGF019=slug==='730ml-pet-honey-squeeze-bottle-flip-top-cap';
  const isGF037=slug==='290ml-pet-honey-squeeze-bottle-silicone-valve-flip-top-cap';
  const isSPP0519=slug==='490ml-pet-honey-squeeze-bottle-flip-top-cap';
  const isSPP0819=slug==='300ml-pet-honey-squeeze-bottle-white-nozzle-cap';
  const isSPP1651=slug==='45ml-pet-mini-honey-bear-bottle-yellow-screw-cap';
  const isSPP2051=slug==='250ml-clear-pet-honey-bear-bottle-yellow-flip-top-cap';
  const isSPP2279=slug==='250ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap';
  const isSPP2827=slug==='225ml-clear-pet-honey-squeeze-bottle-dual-colour-silicone-valve-cap';
  const isSPP2848=slug==='420ml-clear-pet-honey-squeeze-bottle-white-silicone-valve-flip-top-cap';
  const isG107=slug==='729ml-clear-pet-inverted-honey-squeeze-bottle-red-stand-up-flip-top-cap';
  const isG113=slug==='730ml-clear-pet-inverted-honey-squeeze-bottle-white-silicone-valve-cap';
  const isKH2=slug==='952ml-clear-pet-honey-bottle-yellow-wide-dispensing-cap';
  const isA26=slug==='290ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap';
  const isA53=slug==='357ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap';
  const isA72=slug==='183ml-clear-pet-honey-squeeze-bottle-red-silicone-valve-flip-top-cap';
  const isSPP1229=slug==='225ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap';
  const isSPP1230=slug==='247ml-clear-pet-inverted-honey-squeeze-bottle-gold-silicone-valve-cap';
  const isSPP1468=slug==='346ml-semi-transparent-pe-honey-squeeze-bottle-yellow-flip-top-cap';
  const isSPP1642=slug==='78ml-clear-pet-mini-honey-jar-clamp-lid';
  const isSPP1712=slug==='306ml-semi-transparent-pp-honey-beverage-bottle-flip-top-spout-cap';
  const isA421=slug==='223ml-clear-pet-round-honey-jar-white-57-410-screw-lid';
  const isA51=slug==='368ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap';
  const isA52=slug==='183ml-clear-pet-honey-squeeze-bottle-yellow-pointed-nozzle-cap';
  const isA54=slug==='375ml-clear-pet-honey-squeeze-bottle-orange-pointed-nozzle-cap';
  const isAD10=slug==='498ml-clear-pet-honey-jar-black-perforated-screw-cap';
  const isAD4=slug==='220ml-clear-pet-honey-jar-gold-57mm-screw-lid';
  const isF003=slug==='91ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap';
  const isFD85=slug==='325ml-clear-pet-honey-jar-white-63-410-tamper-evident-cap';
  const isFD98=slug==='750ml-clear-pet-honey-jar-white-82mm-tamper-evident-cap';
  const isFD99=slug==='170ml-clear-pet-honey-jar-black-57mm-tamper-evident-cap';
  const isFD99Z=slug==='170ml-brown-pet-honey-jar-black-57mm-tamper-evident-cap';
  const isG07=slug==='ribbed-honey-squeeze-bottle-180ml';
  const isG32=slug==='354ml-clear-pet-inverted-honey-squeeze-bottle-yellow-stand-up-flip-top-cap';
  const isGF025=slug==='264ml-clear-pet-honey-squeeze-bottle-yellow-silicone-valve-flip-top-cap';
  const isGF030=slug==='257ml-clear-pet-honey-squeeze-bottle-black-38-400-flip-top-cap';
  const isYGSSPP0010=slug==='353ml-clear-pet-honey-jar-brown-two-piece-protective-cap';
  const isYGSSPP0832=slug==='356ml-clear-pet-inverted-honey-squeeze-bottle-white-37-400-flip-top-cap';
  const isYGSSPP0833=slug==='283ml-clear-pet-honey-squeeze-bottle-white-37-400-flip-top-cap';
  const isYGSSPP1477=slug==='175ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP1612=slug==='369ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP1640=slug==='356ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP1658=slug==='320ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP1794=slug==='500ml-clear-pet-honey-bottle-clear-tamper-evident-spout-cap';
  const isYGSSPP1967=slug==='195ml-black-pet-honey-jar-black-57mm-tamper-evident-cap';
  const isYGSSPP1968Z=slug==='360ml-brown-pet-honey-jar-black-63mm-tamper-evident-cap';
  const isYGSSPP1988=slug==='183ml-clear-pet-honey-jar-white-37-400-flip-top-cap';
  const isYGSSPP2286=slug==='235ml-clear-pet-honey-bear-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP2390=slug==='270ml-clear-pet-honey-squeeze-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP2593=slug==='420ml-clear-pet-pig-shaped-honey-bottle-natural-38mm-tamper-evident-cap';
  const isYGSSPP2618=slug==='190ml-clear-pet-honey-bottle-yellow-36-5-400-silicone-valve-flip-top-cap';
  const isYGSSPP2859=slug==='148ml-clear-pet-inverted-honey-squeeze-bottle-white-38mm-flip-top-stand-up-cap';
  const isH07=slug==='112mm-ivory-abs-honeycomb-box-clear-ps-snap-on-lid';
  const isYGSSPP2849=slug==='168ml-clear-pet-inverted-honey-bear-bottle-yellow-37-400-flip-top-cap';
  const isYGSSPP2644=slug==='245ml-clear-pet-honey-bottle-orange-flip-top-dispensing-cap';
  const isGlassBeehiveJarRange=slug==='glass-beehive-honey-jars-black-lids';
  const isHexagonalGlassHoneyJar85=slug==='85ml-hexagonal-glass-honey-jar-black-lid';
  const isHexagonalGlassHoneyJar100=slug==='100ml-hexagonal-glass-honey-jar-black-lid';
  const isHexagonalGlassHoneyJar180=slug==='180ml-hexagonal-glass-honey-jar-black-lid';
  const isSquareGlassHoneyJar80=slug==='80ml-square-glass-honey-jar-black-lid';
  const isSquareGlassHoneyJar100=slug==='100ml-square-glass-honey-jar-black-lid';
  const isRoundedSquareGlassHoneyJar100=slug==='100ml-rounded-square-glass-honey-jar-black-lid';
  const isPetInvertedHoneyBottle240YellowStandUp=slug==='240ml-clear-pet-inverted-honey-bottle-yellow-stand-up-cap';
  const isPetHoneyBearBottle240BlackFlipTop=slug==='240ml-clear-pet-honey-bear-bottle-black-flip-top-cap';
  const isPetHotHoneyBottle240BlackNozzle=slug==='240ml-clear-pet-hot-honey-squeeze-bottle-black-nozzle-cap';
  const isPetInvertedHoneyBottle270BlackStandUp=slug==='270ml-clear-pet-inverted-honey-squeeze-bottle-black-stand-up-cap';
  const isBrownPetHoneyBottle720OrangeTamperEvident=slug==='720ml-brown-pet-honey-bottle-orange-tamper-evident-flip-top-cap';
  const isPetInvertedHoneyBottle360WideYellowFlipTop=slug==='360ml-clear-pet-inverted-honey-bottle-wide-yellow-flip-top-cap';
  const isPetHoneySqueezeBottle155YellowTwistNozzle=slug==='155ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap';
  const isPetInvertedHoneyBottle285WideYellowCap=slug==='285ml-clear-pet-inverted-honey-bottle-wide-yellow-stand-up-cap';
  const isPetHoneySqueezeBottle265YellowTwistNozzle=slug==='265ml-clear-pet-honey-squeeze-bottle-yellow-twist-nozzle-cap';
  const showBottleSampleNote = isBrownPetHoneyBottle720OrangeTamperEvident || isPetInvertedHoneyBottle360WideYellowFlipTop || isPetHoneySqueezeBottle155YellowTwistNozzle || isPetInvertedHoneyBottle285WideYellowCap || isPetHoneySqueezeBottle265YellowTwistNozzle;
  const isPetUpsideDownHoneyBottle240WideYellowCap=slug==='240ml-clear-pet-upside-down-honey-bottle-wide-yellow-flip-top-cap';
  const isPetHoneySqueezeBottle640OrangeFlipTop=slug==='640ml-clear-pet-honey-squeeze-bottle-orange-flip-top-cap';
  const isPetHoneySqueezeBottle320GreenFlipTop=slug==='320ml-clear-pet-honey-squeeze-bottle-green-flip-top-cap';
  const isPeHoneyJug3kg=slug==='3kg-natural-pe-honey-jug-handle-yellow-screw-cap';
  const isLatestTemplate=isPetUpsideDownHoneyBottle240WideYellowCap||isPetHoneySqueezeBottle640OrangeFlipTop||isPetHoneySqueezeBottle320GreenFlipTop||isPetInvertedHoneyBottle270BlackStandUp||isPetHotHoneyBottle240BlackNozzle||isPetInvertedHoneyBottle240YellowStandUp||isPetHoneyBearBottle240BlackFlipTop||isPeHoneyJug3kg||isRoundedSquareGlassHoneyJar100||isSquareGlassHoneyJar100||isSquareGlassHoneyJar80||isHexagonalGlassHoneyJar180||isHexagonalGlassHoneyJar100||isHexagonalGlassHoneyJar85||isGlassBeehiveJarRange||isH07||isYGSSPP2859||isYGSSPP2849||isYGSSPP2644||isYGSSPP2618||isA71||isF001||isFD95||isG02||isG09||isG104||isG105||isG109||isG111||isG112||isG12||isG35||isG41_230||isG017||isGF018||isGF019||isGF037||isSPP0519||isSPP0819||isSPP1651||isSPP2051||isSPP2279||isSPP2827||isSPP2848||isG107||isG113||isKH2||isA26||isA53||isA72||isSPP1229||isSPP1230||isSPP1468||isSPP1642||isSPP1712||isA421||isA51||isA52||isA54||isAD10||isAD4||isF003||isFD85||isFD98||isFD99||isFD99Z||isG07||isG32||isGF025||isGF030||isYGSSPP0010||isYGSSPP0832||isYGSSPP0833||isYGSSPP1477||isYGSSPP1612||isYGSSPP1640||isYGSSPP1658||isYGSSPP1794||isYGSSPP1967||isYGSSPP1968Z||isYGSSPP1988||isYGSSPP2286||isYGSSPP2390||isYGSSPP2593;
  const usesLatestTemplate=isLatestTemplate||isBrownPetHoneyBottle720OrangeTamperEvident||isPetInvertedHoneyBottle360WideYellowFlipTop||isPetHoneySqueezeBottle155YellowTwistNozzle||isPetInvertedHoneyBottle285WideYellowCap||isPetHoneySqueezeBottle265YellowTwistNozzle;
  const views=isBrownPetHoneyBottle720OrangeTamperEvident
    ? [
        {key:'full',label:'Brown PET Bottle',detail:'translucent brown PET honey bottle with stepped shoulder, orange flip-top cap and transparent tamper-evident band'},
        {key:'application',label:'Honey Application',detail:'brown PET honey bottle beside honey toast, tea, honeycomb and a honey dipper'}
      ]
    : isPetInvertedHoneyBottle360WideYellowFlipTop
    ? [
        {key:'full',label:'Inverted Bottle',detail:'clear tall rectangular PET inverted honey bottle with wide yellow stand-up flip-top cap'},
        {key:'application',label:'Honey Application',detail:'clear cap-down PET bottle filled with amber honey beside waffles, croissant, coffee and a honey dipper'}
      ]
    : isPetHoneySqueezeBottle155YellowTwistNozzle
    ? [
        {key:'full',label:'Twist-Nozzle Bottle',detail:'clear tall tapered PET honey squeeze bottle with yellow twist-open pointed-nozzle cap'},
        {key:'application',label:'Honey Application',detail:'clear tapered PET squeeze bottle filled with amber honey beside tea, yoghurt and toast'}
      ]
    : isPetInvertedHoneyBottle285WideYellowCap
    ? [
        {key:'full',label:'Inverted Bottle',detail:'clear rectangular PET inverted honey bottle with waisted grip and wide yellow stand-up dispensing cap'},
        {key:'application',label:'Honey Application',detail:'clear cap-down PET bottle filled with amber honey beside pancakes, toast, tea and honeycomb'}
      ]
    : isPetHoneySqueezeBottle265YellowTwistNozzle
    ? [
        {key:'full',label:'Twist-Nozzle Bottle',detail:'clear tapered pear-shaped PET honey squeeze bottle with yellow twist-open pointed-nozzle cap'},
        {key:'application',label:'Honey Application',detail:'clear tapered PET squeeze bottle filled with amber honey beside cheese, toast and tea'}
      ]
    : isPetUpsideDownHoneyBottle240WideYellowCap
    ? [
        {key:'full',label:'Upside-Down Bottle',detail:'clear rectangular PET upside-down honey bottle with softly curved sides and wide yellow stand-up flip-top cap'},
        {key:'application',label:'Honey Application',detail:'clear cap-down PET bottle filled with amber honey beside waffles, yoghurt, tea and fruit'}
      ]
    : isPetHoneySqueezeBottle640OrangeFlipTop
    ? [
        {key:'full',label:'Honey Squeeze Bottle',detail:'clear PET family-size honey squeeze bottle with honeycomb shoulder, ribbed sides and orange flip-top dispensing cap'},
        {key:'application',label:'Honey Application',detail:'clear PET squeeze bottle filled with amber honey beside biscuits, tea and honeycomb'}
      ]
    : isPetHoneySqueezeBottle320GreenFlipTop
    ? [
        {key:'full',label:'Honey Squeeze Bottle',detail:'clear PET honey squeeze bottle with honeycomb shoulder, ribbed sides and green flip-top dispensing cap'},
        {key:'application',label:'Honey Application',detail:'clear PET squeeze bottle filled with amber honey beside toast, tea, yoghurt and fruit'}
      ]
    : isPetInvertedHoneyBottle270BlackStandUp
    ? [
        {key:'full',label:'Inverted Bottle',detail:'curved clear PET inverted honey squeeze bottle with black stand-up flip-top dispensing cap'},
        {key:'application',label:'Honey Application',detail:'clear cap-down PET bottle filled with amber honey beside toast, tea, yoghurt and fruit'}
      ]
    : isPetHotHoneyBottle240BlackNozzle
    ? [
        {key:'full',label:'Hot Honey Bottle',detail:'tall clear PET hot honey squeeze bottle with black pointed-nozzle flip-top dispensing cap'},
        {key:'application',label:'Hot Honey Application',detail:'clear PET squeeze bottle filled with amber hot honey beside pizza, chili peppers and a honey dipper'}
      ]
    : isPetInvertedHoneyBottle240YellowStandUp
    ? [
        {key:'full',label:'Inverted Bottle',detail:'clear PET inverted honey squeeze bottle with ribbed side details and yellow stand-up flip-top dispensing cap'},
        {key:'application',label:'Honey Application',detail:'clear inverted PET bottle filled with amber honey beside pancakes, tea and breakfast foods'}
      ]
    : isPetHoneyBearBottle240BlackFlipTop
    ? [
        {key:'full',label:'Clear Bear Bottle',detail:'clear PET honey bear bottle with molded character details and black flip-top dispensing cap'},
        {key:'application',label:'Honey Application',detail:'clear bear-shaped bottle filled with amber honey beside pancakes, toast, tea and yoghurt'}
      ]
    : isPeHoneyJug3kg
    ? [
        {key:'full',label:'Handled Jug',detail:'natural PE honey jug with integrated handle and yellow PP screw cap for approximately 3 kg honey fills'},
        {key:'closure',label:'Jug & Cap',detail:'natural PE handled honey jug with threaded neck and detached yellow PP screw cap'},
        {key:'body',label:'Neck & Handle',detail:'close-up of the integrated handle and threaded neck on the natural PE honey jug'},
        {key:'cap',label:'Yellow Screw Cap',detail:'yellow ribbed PP screw cap exterior for the handled PE honey jug'}
      ]
    : isRoundedSquareGlassHoneyJar100
    ? [
        {key:'full',label:'Product Detail',detail:'YGS-SPP0588 clear 100 mL rounded square glass honey jar with black screw lid and 58 by 77 mm dimensions'},
        {key:'application',label:'Honey Application',detail:'100 mL rounded square glass honey jar filled with amber honey beside lemon tea and a honey dipper'}
      ]
    : isSquareGlassHoneyJar100
    ? [
        {key:'full',label:'Product Detail',detail:'YGS-SPP0587 clear 100 mL square glass jar with black screw lid and 55 by 75 mm dimensions'},
        {key:'application',label:'Preserve Application',detail:'100 mL square glass jar filled with strawberry preserve beside fresh strawberries and a croissant'}
      ]
    : isSquareGlassHoneyJar80
    ? [
        {key:'full',label:'Product Detail',detail:'YGS-SPP0586 clear 80 mL square glass honey jar with black screw lid and 51 by 54 mm dimensions'},
        {key:'application',label:'Honey Application',detail:'80 mL square glass honey jar filled with amber honey on a place setting with flowers and a honey dipper'}
      ]
    : isHexagonalGlassHoneyJar180
    ? [
        {key:'full',label:'Product Detail',detail:'YGS-SPP0585 clear 180 mL hexagonal glass honey jar with black screw lid and 68 by 86 mm dimensions'},
        {key:'application',label:'Honey Application',detail:'180 mL hexagonal glass honey jar filled with amber honey beside berries, yoghurt and a honey dipper in a bright setting'}
      ]
    : isHexagonalGlassHoneyJar100
    ? [
        {key:'full',label:'Product Detail',detail:'YGS-SPP0584 clear 100 mL hexagonal glass honey jar with black screw lid and 58 by 82 mm dimensions'},
        {key:'application',label:'Honey Application',detail:'100 mL hexagonal glass honey jar filled with amber honey beside lemon tea and a honey dipper in a bright setting'}
      ]
    : isHexagonalGlassHoneyJar85
    ? [
        {key:'full',label:'Product Detail',detail:'YGS-SPP0583 clear 85 mL hexagonal glass honey jar with black screw lid and 55 by 72 mm dimensions'},
        {key:'application',label:'Honey Application',detail:'85 mL hexagonal glass honey jar filled with amber honey beside cheese, fig and crackers in a warm setting'}
      ]
    : isGlassBeehiveJarRange
    ? [
        {key:'full',label:'Product View',detail:'clear ribbed glass beehive honey jar with black screw lid on a white background'},
        {key:'body',label:'Four Sizes',detail:'four clear ribbed glass beehive honey jars with black lids and model-specific diameter and height references'},
        {key:'application',label:'Honey Application',detail:'ribbed glass beehive honey jar filled with amber honey beside toast and a honey dipper in a bright kitchen'}
      ]
    : isH07
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned H-07 square ivory ABS honeycomb box with clear PS snap-on lid, approximately 112 by 112 by 41 mm assembled'},
        {key:'closure',label:'Lid Detail',detail:'clear PS snap-on upper lid for the H-07 honeycomb box shown from above and from the side with 113 mm and 9.6 mm references'},
        {key:'application',label:'Honeycomb Application',detail:'H-07 ivory ABS honeycomb box filled with golden cut honeycomb under a clear PS lid on a warm wooden serving table'}
      ]
    : isYGSSPP2859
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2859 148 mL clear inverted oval PET honey squeeze bottle with white 38 mm flip-top stand-up cap'},
        {key:'closure',label:'Closure Detail',detail:'white PP hinged flip-top stand-up dispensing cap open and closed with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2859 clear inverted PET honey squeeze bottle filled with amber honey beside lemon iced tea and a honey dipper in a bright kitchen'}
      ]
    : isYGSSPP2849
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2849 168 mL clear inverted bear-shaped PET honey bottle with yellow 37-400 flip-top stand-up cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP hinged flip-top stand-up dispensing cap open and closed with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2849 clear inverted bear-shaped PET honey bottle filled with amber honey beside waffles, berries and a honey dipper'}
      ]
    : isYGSSPP2644
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2644 245 mL clear broad-shouldered PET honey bottle with orange flip-top dispensing cap'},
        {key:'closure',label:'Closure Detail',detail:'orange PP hinged flip-top dispensing cap open and closed with 40.5 mm diameter and 17.3 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2644 clear broad-shouldered PET honey bottle filled with amber honey beside fig toast and a honey dipper in a bright kitchen'}
      ]
    : isYGSSPP2618
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2618 190 mL clear straight-sided PET honey bottle shown with yellow 36.5-400 silicone-valve flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP hinged flip-top silicone-valve closure open and closed with 53 mm diameter and 24.4 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2618 clear PET honey bottle filled with amber honey beside yoghurt, berries and a honey dipper in a bright kitchen'}
      ]
    : isYGSSPP2593
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2593 420 mL clear PET pig-shaped honey bottle with natural 38 mm tamper-evident dispensing cap'},
        {key:'closure',label:'Closure Detail',detail:'natural PP tamper-evident dispensing closure shown open and closed with 37 mm outer diameter and 36 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2593 clear pig-shaped PET bottle filled with amber honey beside toast, honeycomb and tea in a bright kitchen'}
      ]
    : isYGSSPP2390
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2390 270 mL clear PET ribbed honey squeeze bottle with yellow 37-400 hinged flip-top dispensing cap'},
        {key:'closure',label:'Cap Detail',detail:'yellow PP hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2390 clear ribbed PET honey squeeze bottle filled with amber honey beside cheese, grapes and crackers in a bright sunlit kitchen'}
      ]
    : isYGSSPP2286
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2286 235 mL clear PET honey bear bottle with yellow 37-400 wide flip-top dispensing cap'},
        {key:'closure',label:'Cap Detail',detail:'yellow PP wide hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP2286 clear PET honey bear bottle filled with amber honey beside a breakfast bowl in a bright sunlit kitchen'}
      ]
    : isYGSSPP1988
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1988 183 mL clear PET curved honey jar with white 37-400 wide flip-top dispensing cap'},
        {key:'closure',label:'Cap Detail',detail:'white PP wide hinged flip-top dispensing cap in open and closed states with 53 mm diameter and 24.3 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1988 clear PET honey jar filled with amber honey beside blueberry pancakes in a bright sunlit kitchen'}
      ]
    : isYGSSPP1968Z
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1968-Z 360 mL brown PET honey jar with black 63 mm tamper-evident screw cap'},
        {key:'closure',label:'Cap Detail',detail:'black PE ribbed tamper-evident screw cap with 63.8 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1968-Z brown PET honey jar with black cap beside honeycomb and fresh bread in a warm kitchen setting'}
      ]
    : isYGSSPP1967
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1967 195 mL black PET honey jar with black 57 mm tamper-evident screw cap'},
        {key:'closure',label:'Cap Detail',detail:'black PP ribbed tamper-evident screw cap with 61.74 mm diameter and 21.92 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1967 black PET honey jar beside honeycomb and a wooden honey dipper in a warm sunlit setting'}
      ]
    : isYGSSPP1794
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1794 500 mL tall clear PET honey bottle with clear tamper-evident spout cap and black dispensing outlet'},
        {key:'closure',label:'Closure Detail',detail:'clear-and-black PP tamper-evident beverage spout cap with protective cover, integrated sealing ring, 42 mm diameter and 33.1 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1794 tall clear PET bottle filled with amber honey beside iced honey tea and honeycomb in a bright kitchen'}
      ]
    : isYGSSPP1658
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1658 320 mL clear PET broad ribbed honey squeeze bottle with yellow hinged flip-top cap from the 37-400 cap family'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1658 broad ribbed clear PET squeeze bottle filled with amber honey beside yoghurt, figs and walnuts in a warm sunlit setting'}
      ]
    : isYGSSPP1640
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1640 356 mL clear PET broad ribbed honey squeeze bottle with yellow 37-400 hinged flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP 37-400 hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1640 broad ribbed clear PET squeeze bottle filled with amber honey beside waffles and berries in a bright breakfast setting'}
      ]
    : isYGSSPP1612
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1612 369 mL clear PET broad ribbed honey squeeze bottle with yellow 37-400 hinged flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP 37-400 hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 21 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1612 broad ribbed clear PET squeeze bottle filled with amber honey beside yoghurt, peach and pistachios in a bright breakfast setting'}
      ]
    : isYGSSPP1477
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1477 175 mL clear PET ribbed honey squeeze bottle with yellow 37-400 hinged flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP 37-400 hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 21.2 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1477 ribbed clear PET squeeze bottle filled with amber honey beside oatmeal, banana and walnuts in a bright breakfast setting'}
      ]
    : isSPP1229
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1229 clear 224.6 mL PET inverted honey squeeze bottle with deep-gold silicone-valve stand-up cap'},
        {key:'closure',label:'Closure Detail',detail:'deep-gold PP stand-up cap in open and closed states with silicone dispensing valve, 67.7 mm width and 29.6 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP1229 clear inverted PET squeeze bottle filled with amber honey beside figs and soft cheese in a warm sunlit setting'}
      ]
    : isYGSSPP0833
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP0833 283 mL clear PET honey squeeze bottle with white 37-400 hinged flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'white PP 37-400 hinged flip-top dispensing cap, 53.3 mm diameter and 24.4 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP0833 clear PET squeeze bottle filled with amber honey beside an iced lemon drink in a bright outdoor setting'}
      ]
    : isYGSSPP0832
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP0832 356 mL clear PET inverted honey squeeze bottle with white 37-400 stand-up flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'white PP 37-400 hinged stand-up flip-top dispensing cap, 53 mm diameter and 24.3 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP0832 inverted PET squeeze bottle filled with amber honey beside strawberry waffles in a bright kitchen'}
      ]
    : isYGSSPP0010
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP0010 353 mL clear PET honey jar with brown two-piece protective cap and semi-transparent outer cover'},
        {key:'closure',label:'Closure Detail',detail:'brown PP two-piece closure with semi-transparent outer cover, 62.7 mm diameter and 37.6 mm height references'},
        {key:'application',label:'Honey Application',detail:'YGS-SPP0010 clear PET jar filled with amber honey beside blueberry pancakes in a bright sunlit kitchen'}
      ]
    : isGF030
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned GF-030 257 mL clear PET honey squeeze bottle with black 38-400 flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'black PP 38-400 hinged flip-top dispensing cap in open and closed states with 40 mm diameter and 16 mm height references'},
        {key:'application',label:'Honey Application',detail:'GF-030 clear PET squeeze bottle filled with amber honey beside fig-and-honey toast in a warm sunlit kitchen'}
      ]
    : isGF025
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned GF-025 264 mL clear PET pear-shaped honey squeeze bottle with yellow silicone-valve flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP 31-400 flip-top cap in open and closed states with silicone dispensing valve, 33.4 mm diameter and 20 mm height references'},
        {key:'application',label:'Honey Application',detail:'GF-025 clear PET squeeze bottle filled with amber honey beside yoghurt, granola and berries in a bright breakfast setting'}
      ]
    : isG32
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned G-32 354 mL clear PET inverted honey squeeze bottle with wide yellow stand-up flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP wide stand-up flip-top dispensing cap in open and closed states with 75.4 mm width and 31.7 mm height references'},
        {key:'application',label:'Honey Application',detail:'G-32 clear PET cap-down squeeze bottle filled with amber honey beside strawberry waffles in a bright breakfast setting'}
      ]
    : isG07
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned G-07 183 mL clear PET oval honey squeeze bottle with yellow silicone-valve flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP 31-400 flip-top cap with silicone dispensing valve, 33.4 mm outside-diameter and 20 mm height references'},
        {key:'application',label:'Honey Application',detail:'G-07 clear PET oval squeeze bottle filled with amber honey beside pancakes in a bright breakfast setting'}
      ]
    : isFD99Z
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned FD-99Z 170 mL brown PET cylindrical honey jar with black 57 mm GZ-89 tamper-evident screw cap'},
        {key:'closure',label:'Cap Detail',detail:'black PE GZ-89 tamper-evident screw cap with 62 mm outside-diameter and 20 mm height references'},
        {key:'application',label:'Honey Application',detail:'FD-99Z compact brown PET honey jar beside honeycomb and a wooden honey dipper in a warm sunlit setting'}
      ]
    : isFD99
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned FD-99 170 mL clear PET cylindrical honey jar with black 57 mm GZ-89 tamper-evident screw cap'},
        {key:'closure',label:'Cap Detail',detail:'black PE GZ-89 tamper-evident screw cap with 62 mm outside-diameter and 20 mm height references'},
        {key:'application',label:'Honey Application',detail:'FD-99 compact clear PET jar filled with amber honey beside cheese and crackers in a sunlit kitchen'}
      ]
    : isFD98
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned FD-98 750 mL clear PET cylindrical honey jar with white 82 mm GZ-85 tamper-evident screw cap'},
        {key:'closure',label:'Cap Detail',detail:'white PE GZ-85 tamper-evident screw cap with 87 mm outside-diameter and 24 mm height references'},
        {key:'application',label:'Honey Application',detail:'FD-98 clear PET wide-mouth jar filled with amber honey beside honey-topped cornbread in a sunlit kitchen'}
      ]
    : isFD85
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned FD-85 325 mL clear PET square-round honey jar with white 63-410 tamper-evident screw cap'},
        {key:'closure',label:'Cap Detail',detail:'white PE GZ-90 tamper-evident screw cap with 66.2 mm outside-diameter and 20.74 mm height references'},
        {key:'application',label:'Honey Application',detail:'FD-85 clear PET jar filled with amber honey beside fig-and-honey toast in a bright café setting'}
      ]
    : isF003
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned F-003 91 mL clear PET slim honey squeeze bottle with protected yellow silicone valve flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'clear PP protective flip-top cap with yellow silicone dispensing valve, 32 mm diameter and 35.7 mm height references'},
        {key:'application',label:'Honey Application',detail:'F-003 slim clear PET bottle filled with amber honey beside an iced honey-and-lemon drink'}
      ]
    : isAD4
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned AD-4 220 mL clear PET rounded honey jar with gold 57 mm screw lid'},
        {key:'closure',label:'Lid Detail',detail:'gold PP GZ-75 screw lid with 60 mm outside-diameter and 16 mm height references'},
        {key:'application',label:'Honey Application',detail:'AD-4 clear PET rounded jar filled with amber honey and fitted with a gold screw lid in a bright breakfast setting'}
      ]
    : isAD10
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned AD-10 498 mL clear PET barrel-profile honey jar with black perforated screw cap'},
        {key:'closure',label:'Closure Detail',detail:'black ribbed PP screw cap with central straw-marked opening, 65.42 mm diameter and 17.04 mm height references'},
        {key:'application',label:'Honey Application',detail:'AD-10 barrel-profile jar filled with amber honey beside an iced honey-and-lemon drink in a bright kitchen'}
      ]
    : isA54
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned A54 375 mL clear PET honey squeeze bottle with orange 41-410 pointed-nozzle cap'},
        {key:'closure',label:'Closure Detail',detail:'orange PP pointed-nozzle dispensing cap with 52 mm outside-diameter and 61 mm height references for the A54 bottle'},
        {key:'application',label:'Honey Application',detail:'filled A54 clear PET honey squeeze bottle with orange pointed-nozzle cap beside honey-drizzled French toast and berries'}
      ]
    : isA52
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned A52 183 mL clear PET honey squeeze bottle with yellow pointed-nozzle cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow PP pointed-nozzle cap with 36 mm outside-diameter and 43.3 mm height references for the A52 bottle'},
        {key:'application',label:'Honey Application',detail:'filled A52 clear PET honey squeeze bottle with yellow pointed-nozzle cap beside honey-glazed fruit and yoghurt'}
      ]
    : isA51
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned A51 368 mL clear PET honey squeeze bottle with orange 41-410 pointed-nozzle cap'},
        {key:'closure',label:'Closure Detail',detail:'orange PP pointed-nozzle dispensing cap with 52 mm outside-diameter and 60 mm height references for the A51 bottle'},
        {key:'application',label:'Honey Application',detail:'filled A51 clear PET honey squeeze bottle with orange pointed-nozzle cap beside a honey-glazed croissant and berries'}
      ]
    : isA421
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned A42-1 223 mL clear PET round honey jar with white 57-410 ribbed screw lid'},
        {key:'closure',label:'Lid Detail',detail:'white PP ribbed screw lid with 60.6 mm outside-diameter and 18.4 mm height references for the A42-1 jar'},
        {key:'application',label:'Honey Application',detail:'filled A42-1 clear PET round honey jar beside honey-glazed pastries and tea'}
      ]
    : isSPP1712
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1712 306 mL semi-transparent PP honey and beverage bottle with recessed label panel and flip-top spout cap'},
        {key:'closure',label:'Closure Detail',detail:'semi-transparent PP hinged flip-top spout cap with 41 mm outside-diameter reference for the YGS-SPP1712 bottle'},
        {key:'application',label:'Beverage Application',detail:'filled YGS-SPP1712 semi-transparent PP bottle beside a chilled lemon and honey beverage'}
      ]
    : isSPP1642
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1642 78 mL clear PET mini honey jar with transparent swing-top clamp lid and metal wire bail'},
        {key:'closure',label:'Lid Detail',detail:'open transparent PET swing-top clamp lid and metal wire-bail assembly for the YGS-SPP1642 jar'},
        {key:'application',label:'Honey Application',detail:'filled YGS-SPP1642 clear PET mini honey jar beside cheese, grapes and crackers'}
      ]
    : isSPP1468
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1468 346 mL semi-transparent PE honey squeeze bottle with yellow flip-top cap'},
        {key:'closure',label:'Closure Detail',detail:'yellow 33.4 mm PP hinged flip-top dispensing cap for the YGS-SPP1468 31-400 bottle'},
        {key:'application',label:'Food Application',detail:'filled YGS-SPP1468 semi-transparent PE squeeze bottle with yellow flip-top cap beside a plated sauce application'}
      ]
    : isA71
    ? [
        {key:'full',label:'Product Detail',detail:'dimensioned bottle and cap view'},
        {key:'closure',label:'Closure Detail',detail:'PP cap and silicone dispensing outlet detail'},
        {key:'application',label:'Honey Application',detail:'filled A71 250 mL clear PET honey squeeze bottle with red silicone dispensing cap in a serving scene'}
      ]
    : isF001
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned F-001 bottle and cap view'},
          {key:'closure',label:'Closure Detail',detail:'37 mm double-wall tamper-evident PP cap detail'},
          {key:'application',label:'Honey Application',detail:'filled F-001 360 mL clear PET honey squeeze bottle beside a breakfast bowl'}
        ]
    : isFD95
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned FD-95 180 mL clear PET honey jar with white tamper-evident cap'},
          {key:'closure',label:'Closure Detail',detail:'white GZ-89 tamper-evident cap dimensions and 57 mm liner route'},
          {key:'application',label:'Honey Application',detail:'filled FD-95 clear PET honey jar beside toast and honey'}
        ]
    : isG02
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-02 160 mL clear PET honey bear bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top dispensing cap dimensions'},
          {key:'application',label:'Honey Application',detail:'filled G-02 clear PET honey bear bottle beside waffles and blueberries'}
        ]
    : isG09
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-09 720 mL natural LDPE honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top dispensing cap dimensions'},
          {key:'application',label:'Honey Application',detail:'filled G-09 natural LDPE honey squeeze bottle beside honey and breakfast food'}
        ]
    : isG104
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-104 320 mL clear PET inverted honey squeeze bottle with black valve cap'},
          {key:'closure',label:'Closure Detail',detail:'black stand-up PP closure with silicone valve dimensions'},
          {key:'application',label:'Honey Application',detail:'filled G-104 clear PET inverted honey bottle standing cap-down on a black valve closure'}
        ]
    : isG105
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-105 360 mL clear PET inverted honey squeeze bottle with yellow stand-up cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow PP supporting closure dimensions for the G-105 inverted bottle'},
          {key:'application',label:'Honey Application',detail:'filled G-105 clear PET inverted honey bottle standing cap-down on a yellow closure'}
        ]
    : isG109
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-109 180 mL clear PET honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top dispensing cap dimensions'},
          {key:'application',label:'Honey Application',detail:'filled G-109 clear PET honey squeeze bottle with yellow flip-top cap beside breakfast food'}
        ]
    : isG111
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-111 250 mL clear PET honey bear bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top dispensing cap dimensions for the G-111 bottle'},
          {key:'application',label:'Honey Application',detail:'filled G-111 clear PET honey bear bottle with yellow flip-top cap beside fresh fruit'}
        ]
    : isG112
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-112 720 mL clear PET inverted honey bottle with orange stand-up cap'},
          {key:'closure',label:'Closure Detail',detail:'orange wide PP stand-up tamper-evident cap dimensions for the G-112 bottle'},
          {key:'application',label:'Honey Application',detail:'filled G-112 clear PET inverted honey bottle standing cap-down beside breakfast food'}
        ]
    : isG12
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-12 360 mL clear PET oval inverted honey bottle with yellow stand-up cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow PP supporting stand-up cap dimensions for the G-12 inverted bottle'},
          {key:'application',label:'Honey Application',detail:'filled G-12 clear PET oval inverted honey bottle standing cap-down beside breakfast food'}
        ]
    : isG35
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-35 355 mL clear PET inverted honey bottle with yellow stand-up tamper-evident cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow PP stand-up tamper-evident cap dimensions for the G-35 inverted bottle'},
          {key:'application',label:'Honey Application',detail:'filled G-35 clear PET inverted honey bottle standing cap-down beside breakfast food'}
        ]
    : isG41_230
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-41 230 mL clear PET honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top cap dimensions and 37 mm induction-liner route'},
          {key:'application',label:'Honey Application',detail:'filled G-41 230 mL clear PET honey squeeze bottle with yellow flip-top cap beside breakfast food'}
        ]
    : isG017
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-017 186 mL clear PET honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top cap dimensions and 37 mm induction-liner route'},
          {key:'application',label:'Honey Application',detail:'filled G-017 186 mL clear PET honey squeeze bottle with yellow flip-top cap beside breakfast food'}
        ]
    : isGF018
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned GF-018 365 mL clear PET honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top cap dimensions and 37 mm induction-liner route'},
          {key:'application',label:'Honey Application',detail:'filled GF-018 365 mL clear PET honey squeeze bottle with yellow flip-top cap beside breakfast food'}
        ]
    : isGF019
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned GF-019 730 mL clear PET honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top cap dimensions and 37 mm induction-liner route'},
          {key:'application',label:'Honey Application',detail:'filled GF-019 730 mL clear PET honey squeeze bottle with yellow flip-top cap beside breakfast food'}
        ]
    : isGF037
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned GF-037 290 mL clear PET honey squeeze bottle with white flip-top valve cap'},
          {key:'closure',label:'Closure Detail',detail:'white 53.42 mm PP flip-top cap with T3 silicone dispensing valve'},
          {key:'application',label:'Honey Application',detail:'filled GF-037 290 mL clear PET honey squeeze bottle with white silicone valve flip-top cap beside breakfast food'}
        ]
    : isSPP0519
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP0519 490 mL clear PET honey squeeze bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top cap dimensions and 37 mm induction-liner route'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP0519 490 mL clear PET honey squeeze bottle with yellow flip-top cap beside prepared food'}
        ]
    : isSPP0819
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP0819 300 mL clear PET honey squeeze bottle with white protective nozzle cap'},
          {key:'closure',label:'Closure Detail',detail:'white 61 mm PP pointed-nozzle closure and removable protective cover dimensions'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP0819 300 mL clear PET honey squeeze bottle with white nozzle cap beside honey toast'}
        ]
    : isSPP1230
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1230 247 mL clear PET inverted honey squeeze bottle with deep-gold stand-up cap'},
          {key:'closure',label:'Closure Detail',detail:'deep-gold 67.5 mm PP stand-up cap with silicone dispensing valve for YGS-SPP1230'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP1230 247 mL clear PET inverted honey bottle standing cap-down beside honey toast'}
        ]
    : isA72
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned A72 183 mL clear PET honey squeeze bottle with red flip-top dispensing cap'},
          {key:'closure',label:'Closure Detail',detail:'red 45 mm PP flip-top dispensing cap with optional silicone valve for the A72 bottle'},
          {key:'application',label:'Honey Application',detail:'filled A72 183 mL clear PET honey squeeze bottle with red silicone-valve flip-top cap beside honey cheesecake and raspberries'}
        ]
    : isA53
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned A53 357 mL clear PET straight-sided honey squeeze bottle with yellow pointed-nozzle cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow GZ-26 and GZ-62 pointed-nozzle PP cap options with 52 mm by 60 mm reference dimensions'},
          {key:'application',label:'Honey Application',detail:'filled A53 357 mL clear PET honey squeeze bottle with yellow pointed-nozzle cap beside fresh fruit'}
        ]
    : isA26
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned A26 290 mL clear PET tapered honey squeeze bottle with yellow pointed-nozzle cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow GZ-43 pointed-nozzle PP cap with transparent protective overcap and dimensions'},
          {key:'application',label:'Honey Application',detail:'filled A26 290 mL clear PET honey squeeze bottle with yellow pointed-nozzle cap beside pears and honey'}
        ]
    : isKH2
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned KH-2 952 mL clear PET barrel-profile honey bottle with yellow wide dispensing cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 76.5 mm wide GZ-131 PP dispensing cap with raised perforated outlet for KH-2'},
          {key:'application',label:'Honey Application',detail:'filled KH-2 952 mL clear PET honey bottle with yellow wide dispensing cap beside a honey drink and lemon'}
        ]
    : isG113
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-113 730 mL clear PET ribbed inverted honey squeeze bottle with white stand-up silicone valve cap'},
          {key:'closure',label:'Closure Detail',detail:'white 96 mm wide PP stand-up cap with protected silicone dispensing valve for G-113'},
          {key:'application',label:'Honey Application',detail:'filled G-113 730 mL clear PET inverted honey squeeze bottle standing cap-down beside honey toast'}
        ]
    : isG107
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned G-107 729 mL clear PET inverted honey squeeze bottle with red stand-up flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'orange-red 96 mm wide PP stand-up flip-top cap for G-107'},
          {key:'application',label:'Honey Application',detail:'filled G-107 729 mL clear PET inverted honey squeeze bottle with red stand-up cap beside breakfast oats'}
        ]
    : isSPP2848
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2848 420 mL clear PET honey squeeze bottle with white silicone valve flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'white 53.42 mm PP flip-top cap with T3 silicone dispensing valve for YGS-SPP2848'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP2848 420 mL clear PET honey squeeze bottle with white flip-top cap beside honey waffles'}
        ]
    : isSPP2827
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2827 225 mL clear PET honey squeeze bottle with transparent dual-colour silicone valve cap'},
          {key:'closure',label:'Closure Detail',detail:'transparent 41 mm PP protective cap with silicone dispensing valve for YGS-SPP2827'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP2827 225 mL clear PET honey squeeze bottle with transparent silicone valve cap beside cheese, figs and honey'}
        ]
    : isSPP2279
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2279 250 mL clear PET honey squeeze bottle with transparent dual-colour silicone valve cap'},
          {key:'closure',label:'Closure Detail',detail:'transparent 41 mm PP protective cap with black silicone dispensing valve for YGS-SPP2279'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP2279 250 mL clear PET honey squeeze bottle with transparent silicone valve cap beside breakfast yoghurt'}
        ]
    : isSPP2051
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP2051 250 mL clear PET honey bear bottle with yellow flip-top cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 40 mm PP flip-top cap dimensions and 37 mm induction-liner route for YGS-SPP2051'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP2051 250 mL clear PET honey bear bottle with yellow flip-top cap beside toast and tea'}
        ]
    : isSPP1651
      ? [
          {key:'full',label:'Product Detail',detail:'dimensioned YGS-SPP1651 45 mL clear PET mini honey bear bottle with yellow screw cap'},
          {key:'closure',label:'Closure Detail',detail:'yellow 27 mm PP screw cap dimensions for the YGS-SPP1651 mini bear bottle'},
          {key:'application',label:'Honey Application',detail:'filled YGS-SPP1651 45 mL clear PET mini honey bear bottle with yellow screw cap beside tea and gift packaging'}
        ]
    : isClosure?closureViews:containerViews;
  const [selected,setSelected]=useState(0);
  const active=views[selected];
  const source=(key:string)=>`/assets/honey-gallery/${slug}/${key}.webp`;
  const fullWidth=isGlassBeehiveJarRange||isF001?1024:1254;
  const assetVersion=isPetUpsideDownHoneyBottle240WideYellowCap?'20261223e':isPetHoneySqueezeBottle640OrangeFlipTop?'20261223d':isPetHoneySqueezeBottle320GreenFlipTop?'20261223c':isPetInvertedHoneyBottle270BlackStandUp?'20261223b':isPetHotHoneyBottle240BlackNozzle?'20261223a':isPetInvertedHoneyBottle240YellowStandUp?'20261222b':isPetHoneyBearBottle240BlackFlipTop?'20261222a':isPeHoneyJug3kg?'20261221a':isGlassBeehiveJarRange?'20261218a':isH07?'20261216b':isYGSSPP2859?'20261216a':isGF025?'20261214c':isG32?'20261214b':isG07?'20261214a':isFD98?'20261212u':isFD85?'20261212t':isF003?'20261212s':isAD4?'20261212r':isAD10?'20261212q':isA54?'20261212p':isA52?'20261212o':isA51?'20261212n':isA421?'20261212m':isSPP1712?'20261212l':isSPP1642?'20261212k':isSPP1468?'20261212j':isSPP1230?'20261212i':isA72?'20261212h':isA53?'20261212g':isA26?'20261212f':isKH2?'20261212e':isG113?'20261212d':isG107?'20261212c':isSPP2848?'20261212b':isSPP2827?'20261212a':isSPP2279?'20261211m':isSPP2051?'20261211l':isSPP1651?'20261211k':isSPP0819?'20261211j':isSPP0519?'20261211i':isGF037?'20261211h':isGF019?'20261211g':isGF018?'20261211f':isG017?'20261211e':isG41_230?'20261211d':isG35?'20261211c':isG104||isG105||isG109||isG111||isG112||isG12?'20261211b':'20261209d';
  const resolvedAssetVersion=isBrownPetHoneyBottle720OrangeTamperEvident?'20261223j':isPetInvertedHoneyBottle360WideYellowFlipTop?'20261223i':isPetHoneySqueezeBottle155YellowTwistNozzle?'20261223h':isPetInvertedHoneyBottle285WideYellowCap?'20261223g':isPetHoneySqueezeBottle265YellowTwistNozzle?'20261223f':assetVersion;
  const imageSource=(key:string)=>usesLatestTemplate?`${source(key)}?v=${resolvedAssetVersion}`:source(key);
  const imageSourceSet=(key:string)=>usesLatestTemplate
    ? `/assets/honey-gallery/${slug}/${key}-480.webp?v=${resolvedAssetVersion} 480w, /assets/honey-gallery/${slug}/${key}-768.webp?v=${resolvedAssetVersion} 768w, ${source(key)}?v=${resolvedAssetVersion} ${fullWidth}w`
    : responsiveImageSet(source(key));
  return <div className="honey-gallery" aria-label={`${title} image gallery`}>
    <figure className="honey-gallery-stage">
      <img src={imageSource(active.key)} srcSet={imageSourceSet(active.key)} sizes="(max-width: 700px) 92vw, (max-width: 1000px) 52vw, 600px" alt={`${title} — ${active.detail}`} width={usesLatestTemplate?fullWidth:1536} height={usesLatestTemplate?fullWidth:1024} fetchPriority="high" decoding="async"/>
      <figcaption aria-live="polite">{active.label}</figcaption>
    </figure>
    <div className="honey-gallery-thumbnails" role="group" aria-label="Choose a product view">
      {views.map((view,i)=><button type="button" key={view.key} aria-label={`Show ${view.label.toLowerCase()}`} aria-pressed={selected===i} onClick={()=>setSelected(i)}>
        <img src={source(view.key).replace('.webp','-480.webp')} alt="" width={480} height={320} loading="lazy" decoding="async"/>
        <span>{view.label}</span>
      </button>)}
    </div>
    {isYGSSPP2859 && <p className="note product-image-caption">The white flip-top cap doubles as a base for this inverted bottle.</p>}
    {isH07 && <p className="note product-image-caption">We supply the H-07 box without regional restrictions. Try the GZ-34 base and GZ-9 lid together with your cut honeycomb.</p>}
    {isYGSSPP2849 && <p className="note product-image-caption">The yellow flip-top cap lets this bear bottle stand upside down.</p>}
    {isPetHoneySqueezeBottle640OrangeFlipTop && <p className="note product-image-caption">We supply this clear PET honey squeeze bottle with an orange PP flip-top cap for approximately 907 g or 32 oz honey fills.</p>}
    {isPetUpsideDownHoneyBottle240WideYellowCap && <p className="note product-image-caption">We supply this clear PET upside-down honey bottle with a wide yellow PP stand-up flip-top cap for approximately 340 g honey fills.</p>}
    {!isH07 && !isYGSSPP2859 && !isYGSSPP2849 && !isPetUpsideDownHoneyBottle240WideYellowCap && !isPetHoneySqueezeBottle640OrangeFlipTop && <p className="note product-image-caption">{isGlassBeehiveJarRange?"Compare our 100, 200, 350 and 720 mL beehive jars with black screw lids.":isYGSSPP2390?"Ask us for a sample to try the yellow flip-top cap with your honey.":isYGSSPP2286?"The flat front panel gives you room for a label between the bear’s paws.":isYGSSPP1988?"The wide white cap opens on a hinge for dispensing honey.":isYGSSPP1968Z?"Our brown PET jar pairs with a ribbed black screw cap.":isYGSSPP1967?"The photo shows a black jar. Ask us to confirm colour and opacity before you order.":isYGSSPP1794?"A translucent cover protects the black spout between uses.":isYGSSPP1658?"We’ll check the bottle neck against the yellow flip-top cap before you order.":isYGSSPP1640?"The ribbed sides give you a grip while you squeeze the bottle.":isYGSSPP1612?"The broad front panel leaves room for your label between the ribs.":isYGSSPP1477?"The compact bottle measures about 126.8 mm high with the cap fitted.":isSPP1229?"The wide gold cap doubles as a base for cap-down storage.":isYGSSPP0833?"The white flip-top lid opens on a hinge and stays attached as you pour.":isYGSSPP0832?"We can help you position your label for cap-down display.":isYGSSPP0010?"The translucent cover fits over the brown inner cap.":isGF030?"The black hinged cap opens to expose the dispensing outlet.":isGF025?"The yellow flip-top cap houses a silicone dispensing valve.":isG32?"The wide yellow cap supports the bottle when stored upside down.":isFD99Z?"The brown PET jar is about 82 mm high with the black cap fitted.":isFD99?"The short, clear jar leaves room for a wraparound label.":isFD98?"The white GZ-85 cap has a tamper band around its base.":isFD85?"The flat sides leave room for a label on each face.":isF003?"The clear flip-top cover protects the yellow dispensing valve.":isAD4?"The gold GZ-75 lid screws onto the wide neck.":isAD10?"The ribbed black lid has a central opening marked for a straw.":isA54?"A removable cover protects the orange nozzle.":isA52?"The yellow GZ-20 cap has a narrow dispensing tip.":isA51?"The oval body tapers towards the orange nozzle.":isA421?"The circular front panel fits a round label about 40 mm across.":isSPP1712?"The hinged cover stays attached when you open the spout.":isSPP1642?"A metal wire bail holds the clear lid in place.":isSPP1468?"The yellow cap opens on a hinge for dispensing.":isSPP1230?"The wide gold cap supports the bottle upside down.":isA72?"The red flip-top cap is available with or without a silicone valve.":isA53?"The straight sides leave space for a wraparound label.":isA26?"The label panel widens towards the base of the bottle.":isKH2?"The yellow GZ-131 cap has a raised central outlet.":isG113?"The wide flip-top cap forms a base for cap-down storage.":showBottleSampleNote?`Ask us for a sample to check the bottle dimensions, cap fit and label area.`:isPetHoneySqueezeBottle320GreenFlipTop?`We supply this clear PET honey squeeze bottle with a green PP flip-top cap for approximately 454 g or 16 oz honey fills.`:isPetInvertedHoneyBottle270BlackStandUp?`We supply this clear PET inverted honey bottle with a black PP stand-up cap for approximately 374 g or 13.2 oz honey fills.`:isPetHotHoneyBottle240BlackNozzle?`The hinged black lid covers the pointed nozzle between servings.`:isPetInvertedHoneyBottle240YellowStandUp?`The wide yellow cap doubles as a base for cap-down storage.`:isPetHoneyBearBottle240BlackFlipTop?`The molded paws frame the front label panel.`:isPeHoneyJug3kg?`The side handle gives you a grip for lifting and pouring.`:isRoundedSquareGlassHoneyJar100?`YGS-SPP0588 measures 58 mm wide and 77 mm tall.`:isSquareGlassHoneyJar100?`YGS-SPP0587 measures 55 mm wide and 75 mm tall.`:isSquareGlassHoneyJar80?`YGS-SPP0586 measures 51 mm wide and 54 mm tall.`:isHexagonalGlassHoneyJar180?`YGS-SPP0585 measures 68 mm in diameter and 86 mm tall.`:isHexagonalGlassHoneyJar100?`YGS-SPP0584 measures 58 mm in diameter and 82 mm tall.`:isHexagonalGlassHoneyJar85?`Our 85 mL jar measures 55 mm across and 72 mm high with a black screw lid.`:isYGSSPP2644?`We’ll confirm the height with the cap fitted before you finalise your carton design.`:isYGSSPP2618?`The photo shows a yellow cap. Our production colours are black and white.`:isYGSSPP2593?`The pig-shaped bottle shown here has a natural-colour tamper-evident cap.`:isF003?`Model F-003 is supplied as a matched clear PET bottle and clear PP protective flip-top cap with a yellow silicone dispensing valve; approve valve flow and leakage with the intended honey.`:isG113?`Model G-113 is a restricted private-mould pack that is not available for standard sale; confirm authorised access or request an open-sale alternative.`:isA71?`Model A71 is supplied as a matched bottle, PP cap, silicone dispensing outlet and liner assembly.`:isF001?`Model F-001 is supplied as a matched PET bottle, double-wall tamper-evident PP cap and induction-liner assembly.`:isFD95?`Model FD-95 is supplied as a matched PET jar, wide-mouth tamper-evident PE cap and selected 57 mm liner assembly.`:isG02?`Model G-02 is supplied as a matched clear PET bear bottle, yellow PP flip-top cap and 37 mm foamed induction-liner assembly.`:isG09?`Model G-09 pairs a natural LDPE bottle with a yellow PP flip-top cap and 37 mm foamed induction liner; supply is subject to private-mould availability.`:isG104?`Model G-104 is supplied as a matched clear PET inverted bottle and black PP stand-up cap with a silicone dispensing valve.`:isG105?`Model G-105 pairs a clear PET inverted bottle with a yellow PP supporting closure; this restricted private-mould model is not offered as a standard open-sale item.`:isG109?`Model G-109 is supplied as a matched clear PET bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isG111?`Model G-111 is supplied as a matched clear PET honey bear bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isG112?`Model G-112 pairs a clear PET inverted bottle with a wide orange PP stand-up tamper-evident cap; this restricted private-mould model is not offered as a standard open-sale item.`:isG12?`Model G-12 is supplied as a matched clear oval PET inverted bottle and yellow PP supporting stand-up cap; approve the outlet and sealing route with the filled pack.`:isG35?`Model G-35 pairs a clear PET inverted bottle with a wide yellow PP stand-up tamper-evident cap; this restricted private-mould model is not offered as a standard open-sale item.`:isG41_230?`This G-41 230 mL specification is supplied as a matched clear PET bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isG017?`Model G-017 is supplied as a matched clear PET bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isGF018?`Model GF-018 is supplied as a matched clear PET bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isGF019?`Model GF-019 is supplied as a matched clear PET bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isGF037?`Model GF-037 is supplied as a matched clear PET bottle, white PP hinged flip-top cap and T3 silicone dispensing-valve assembly.`:isSPP0519?`Model YGS-SPP0519 is supplied as a matched clear PET bottle, yellow PP hinged flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isSPP0819?`Model YGS-SPP0819 is supplied as a matched clear PET bottle and white PP pointed-nozzle closure with a removable protective cover.`:isSPP1651?`Model YGS-SPP1651 is supplied as a matched clear PET mini honey bear bottle and yellow PP screw cap; confirm the selected liner with the filled pack.`:isSPP2051?`Model YGS-SPP2051 is supplied as a matched clear PET honey bear bottle, yellow PP flip-top cap and 37 mm foamed aluminium induction-liner assembly.`:isSPP2279?`Model YGS-SPP2279 is supplied as a matched clear PET bottle and transparent dual-colour PP closure with a silicone dispensing valve; approve the complete valve pack with the intended product.`:isSPP2827?`Model YGS-SPP2827 is supplied as a matched clear PET bottle and transparent dual-colour PP closure with a silicone dispensing valve; approve the complete valve pack with the intended product.`:isSPP2848?`Model YGS-SPP2848 is a restricted Felice private-mould pack that is not available for standard sale; confirm authorised access or request an open-sale alternative.`:isClosure?`${title} is matched to the selected container by its complete finish, liner or valve and assembled fit.`:`The ${title} drawing and physical sample define the selected shape, dimensions and closure.`}</p>}
  </div>;
}
