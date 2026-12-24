import ProductStory from './ProductStory.jsx';
import m365 from './SceneM365.jsx';
import agent from './SceneAgent.jsx';
import nube from './SceneNube.jsx';
import backup from './SceneBackup.jsx';
import dataplatform from './SceneDataplatform.jsx';
import veeamone from './SceneVeeamone.jsx';

// Capítulo de los productos de Veeam. La llave de cada escena es el slug del producto en `modules`.
const scenes = { 'backup-replication': backup, 'data-platform': dataplatform, 'veeam-one': veeamone, 'microsoft-365': m365, agent, 'respaldo-en-la-nube': nube };
export default (props) => <ProductStory {...props} scenes={scenes} />;
