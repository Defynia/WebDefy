import ProductStory from './ProductStory.jsx';
import complete from './SceneComplete.jsx';
import identity from './SceneIdentity.jsx';
import cloudsec from './SceneCloudsec.jsx';
import aisiem from './SceneAisiem.jsx';
import purple from './ScenePurple.jsx';
import mdr from './SceneMdr.jsx';

// Capítulo de los productos de SentinelOne. La llave de cada escena es el slug del producto en `modules`.
const scenes = { 'singularity-complete': complete, 'singularity-identity': identity, 'singularity-cloud': cloudsec, 'ai-siem': aisiem, 'purple-ai': purple, mdr };
export default (props) => <ProductStory {...props} scenes={scenes} />;
