import ProductStory from './ProductStory.jsx';

// Capítulo de los productos de SentinelOne. La llave de cada escena es el slug del producto en `modules`.
const scenes = {};
export default (props) => <ProductStory {...props} scenes={scenes} />;
