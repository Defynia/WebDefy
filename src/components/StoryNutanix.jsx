import ProductStory from './ProductStory.jsx';
import ahv from './SceneAhv.jsx';
import prism from './ScenePrism.jsx';
import ncm from './SceneNcm.jsx';
import unified from './SceneUnified.jsx';
import files from './SceneFiles.jsx';
import ndb from './SceneNdb.jsx';

// Capítulo de los productos de Nutanix. La llave de cada escena es el slug del producto en `modules`.
const scenes = { ahv, prism, 'cloud-manager': ncm, 'unified-storage': unified, files, 'database-service': ndb };
export default (props) => <ProductStory {...props} scenes={scenes} />;
