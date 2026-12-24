import ProductStory from './ProductStory.jsx';
import central from './SceneCentral.jsx';
import clearpass from './SceneClearpass.jsx';

// Capítulo de los productos de HPE Aruba. La llave de cada escena es el slug del producto en `modules`.
const scenes = { central, clearpass };
export default (props) => <ProductStory {...props} scenes={scenes} />;
