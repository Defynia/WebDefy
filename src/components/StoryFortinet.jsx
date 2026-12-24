import ProductStory from './ProductStory.jsx';
import fortimail from './SceneFortimail.jsx';
import fortianalyzer from './SceneFortianalyzer.jsx';
import fortimanager from './SceneFortimanager.jsx';
import forticlient from './SceneForticlient.jsx';
import fortidlp from './SceneFortidlp.jsx';
import fortiweb from './SceneFortiweb.jsx';
import fortiguard from './SceneFortiguard.jsx';

// Capítulo de los productos de Fortinet. La llave de cada escena es el slug del producto en `modules`.
const scenes = { fortimail, fortianalyzer, fortimanager, forticlient, fortidlp, fortiweb, 'fortiguard-forticare': fortiguard };
export default (props) => <ProductStory {...props} scenes={scenes} />;
