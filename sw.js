/* Two Words Hebrew: the service worker of the home-screen app.

   It keeps one cache. A file is stored under its address plus the start of its sha256
   ("audio/w000.mp3?h=0123456789abcdef"). So a file that is the same in two releases is fetched
   once, and a changed file never hides behind an old name. Nothing is stored before its bytes
   were checked against the sum in FILES.

   The build (build_pwa.py) fills in BUILD, FILES and TYPES. */
'use strict';

const BUILD = '1efa186d0c68';
/* path -> [sha256, bytes]: every file the app can ask for */
const FILES = {
 "audio/k000.mp3": ["365506ff7c3d732833a9954d2094a81710f1d4dc71affccccf6773c38c719b32", 79200],
 "audio/k001.mp3": ["b0aaad51c793c8cba296325b81385a0ad2de033c0ca62a2ed1cbf8fc394c34b2", 4320],
 "audio/k002.mp3": ["c7b373cb93a3b494740ef8d29e65425981607e20a5d2154e5bef98427552eca3", 88920],
 "audio/manifest.json": ["cded98e5ca5f3fbfac7c5fb62435e5d0e4e4d6deecf9793b66d33294155f4432", 215677],
 "audio/s000.mp3": ["4bf021ce8195386815821412e58af3f6e50f696c09000a6dbb416e2196f869b4", 216120],
 "audio/s001.mp3": ["8d61ebcee15e11bb3612b9976da7ebf4cca9d92b4f10c7d0490557a9bd6159bf", 218640],
 "audio/s002.mp3": ["c07befae5c35beea26a207a553b6726a97b89f2f56a0d36fce80f6d2a6cf3eab", 217200],
 "audio/s003.mp3": ["ff23e68385acfdc2185a7f8bf12571864bf41fe70e6bf10b45d4d0fed6c8c349", 219960],
 "audio/s004.mp3": ["f4d42fa64c7b006df6df3a0eddbcd1e573edcc3eeac8690fba6f50fc2620bb63", 215640],
 "audio/s005.mp3": ["8fdeb7d1641499684865004fe9d6b164ecc2363778fb07b79214721ce3e0e753", 226680],
 "audio/s006.mp3": ["affc6d6d1b279f8630e8c473ebb0af56e420612fc92986cb60de6ab4063d7e15", 233760],
 "audio/s007.mp3": ["4df902a20f3c029fdb2f02a9bac29910b753f7dbfae0106480a9dfa8be8d99af", 237960],
 "audio/s008.mp3": ["e71e3fa4704dd0eedd155c99c9e18c9823c4ff3784eef4fbc06ed83dcac4d57a", 233160],
 "audio/s009.mp3": ["009dc23f7da3f709fa66c98716f36ea6aa1901c0e998c83fe4c8c5a0efc19db1", 232320],
 "audio/s010.mp3": ["163c62048f8afe7ef05cfcc48d0a730f6d2d3649bd28fc82e98e5b7eebbf6172", 239160],
 "audio/s011.mp3": ["260618ff71b4ec52267be1b3284a9bc29859657a0c7075f460a6bb01cd0b254d", 230640],
 "audio/s012.mp3": ["0300644914ad84fcd560bc91bb51815712a554b90f802cd86af350d3687d734f", 226800],
 "audio/s013.mp3": ["7bf06d8993887cb1060d8f552c3a2d30d9bc46c0b1320706685bec7eed10684a", 236040],
 "audio/s014.mp3": ["96bb492cd4b156b4b0784367ca65f384d75819f0f893d2732af18e0b8deba17a", 242400],
 "audio/s015.mp3": ["87842d9d9814e682b0ccbf912031b462bf96f177d09a1d8e399f7705b6eb2c38", 225960],
 "audio/s016.mp3": ["619a00c2324a2ea512b0575cfeced4021e090f724b2918a48843293d647f2d81", 242280],
 "audio/s017.mp3": ["2703be690f0e8a7986f8c773940c27dd69e90b598fce615aaf2641ac14b71102", 233760],
 "audio/s018.mp3": ["6fc60a22a582c38268d1b8b3bf77da46840093b4d9ec9c2f229f678c7b64b3f3", 232680],
 "audio/s019.mp3": ["6c7f6299b39dddcfa07147c6e49156829af1c7a451b05983e7626ab75209805f", 247200],
 "audio/s020.mp3": ["806cbb1a744ef1a56f156cc0a2713b6007198fe1658e4343e657a4076d4700bc", 228720],
 "audio/s021.mp3": ["059c93f18ddb23b42a8892334539710b85a53ad2787b60624a1b1317963b216d", 240720],
 "audio/s022.mp3": ["0d7a116cdb5a4ed709514b5df5349d4ab395cd93e846715544ddf71fae1c571a", 235560],
 "audio/s023.mp3": ["99fcbda8259d4d817096cafccbc149380a331930ff77b3a42562213ee4b826d1", 230160],
 "audio/s024.mp3": ["c4b23ebbedb576d63ecf3c3787c586ba2b940d7ceb193cd8e99e91dda668e906", 233640],
 "audio/s025.mp3": ["c50ad934e7f05d50b0d7fdd37e700b792bb2fc6b998cba5b6403585d19264259", 225720],
 "audio/s026.mp3": ["5e6ae0cee1843597197b4ad358c7188979a0838760eec4b14bc22b04a65d5b33", 228840],
 "audio/s027.mp3": ["5d8382fe81793a153b27ababaa75132d1391ea3c29b4a8762f7d5b1229fda98d", 229560],
 "audio/s028.mp3": ["b8b5dcdbe5267b4dea560b4c386c911a2501b1d51eee40a6c5c06367f621dcb8", 243480],
 "audio/s029.mp3": ["46d35e3f9085f09129f1fd6dfc9ebfdaa8ab10e13a4a4fd877a225ecdfe7897e", 234000],
 "audio/s030.mp3": ["ea819b8eab9cd74a593ae7e3983e301bde13d18c41bce1649c423e49bcd9ae2e", 236760],
 "audio/s031.mp3": ["91d831cd49c050b91da76c7dd4aab0b8ce303d82e0323b79485dbe72c822db3d", 247560],
 "audio/s032.mp3": ["354662f52cf772cd848dc8eeb94346bd63819872f6c448fad8e89ba1ff83d590", 239520],
 "audio/s033.mp3": ["956caa4a42116f87bee5fe8e86389b92571d1f91b769590cbd46966facb8f483", 241680],
 "audio/s034.mp3": ["0735ba0b0321ed16069d4a699865e4c1c71e064ac6f61f0e7498ac0b62750ca2", 245880],
 "audio/s035.mp3": ["e37541450f98c2067830f054f0f28990153b915f78d78e82a7374afa19e5ba2b", 231720],
 "audio/s036.mp3": ["d8e6c3bf51e5c9b8bdb924ef885d5e7bce28be25346c71ea17935d8ae43d2407", 238560],
 "audio/s037.mp3": ["85983d656c49af969f891b18b692c01b0020a97e96b909876829569bcdc6866b", 239280],
 "audio/s038.mp3": ["01d90ae3769efae9f4ac75aa8352a93553eb0e6ec9e516f79ad05ec703a72d70", 247080],
 "audio/s039.mp3": ["41131324fe8d86f6bf7288d8a04d4a0cce88cca83fed6f65f541b037c9ff1eb4", 251040],
 "audio/s040.mp3": ["5a354aaf706684057f6db6a6931980940edf6c6880d223238b88e12cbbea65cf", 241440],
 "audio/s041.mp3": ["eaa5e4ef42b79797b92f15b26bb0a62274c96d99a0310af2e8ecac06708e8e3b", 239520],
 "audio/s042.mp3": ["2dea4cdcb0bf4d825b5b6e16f4b58f73feaf5461ca5c599cf7634b625bc60e29", 234480],
 "audio/s043.mp3": ["195b129425037b854f788955f4c3ad389cc4ce6137d4612c022ceef9e611296c", 232800],
 "audio/s044.mp3": ["509e60234838c19c9dbb77485f89d724c64eb39d1d620d5121633ac338963b99", 248640],
 "audio/s045.mp3": ["3f8c1fbdf6a3ae5424349ab6074d5c05a14b14a59fa9b3040dc3eb35badbebb2", 247200],
 "audio/s046.mp3": ["4b7c04bd970c948ff8cd76864b3ad69b6db57c61b4a512ce79be605154dce5ff", 250800],
 "audio/s047.mp3": ["a4abdb84ddc63451c54b606cb9654a7a8440732f75a3b5704f5a3bdde44fbe4d", 245040],
 "audio/s048.mp3": ["b44b08dc9e4463505616d9684035a798e324dda8c99789cf6fca6a05ce79c60d", 242160],
 "audio/s049.mp3": ["15a1b9dab39f998efdfeab62a56b28a081912e91cb386a0979f8ce059261f66d", 249960],
 "audio/s050.mp3": ["34e97f14f883f8007758e327c79415fdbb1c3a51d9a9ab6ec21ba0e12e46cf60", 245160],
 "audio/s051.mp3": ["a2e198797b6977f9b3c256a09219e662ade753a9e37106342fd18b4a9f9b9e91", 241800],
 "audio/s052.mp3": ["d5de89343b38e912221650bde20636726f76c9cb235bdcb643ffde8293741e49", 239640],
 "audio/s053.mp3": ["66c3a03b7442811e717e7fece0f113126db2b7a40dc09459d23dc65573aaada4", 238800],
 "audio/s054.mp3": ["8879168e52a8378da864f9f31fcd2ee76adbf120c641f50da3ee6aabb9a4c1af", 252360],
 "audio/s055.mp3": ["98c9b72079d8ec04875863ed5eb6b9366627a73129c58bc25f76b3404977bdf8", 257040],
 "audio/s056.mp3": ["3591cd3b5ff59b54b11037e144ca1457632e94f579a3d8968d6121ff5547a842", 245760],
 "audio/s057.mp3": ["2be847950e9a506ade1000653c242ccc165046a1e63483fc39dc2b5342113189", 242520],
 "audio/s058.mp3": ["64570d759536b57471eca50d04fc2fd1935d702c77869e9238b51fe15e6d22e0", 237840],
 "audio/s059.mp3": ["3034a8080298af0385d764306e461b496fe14eefd7e406b0f661e67e5002967d", 236400],
 "audio/s060.mp3": ["8f34c0b6f760595e4a029e78b4c84856988831a9edb12b463a8988a2fa47dee6", 254880],
 "audio/s061.mp3": ["ef9bdbc795362a596a14231a75d1c370ce894c71064e138c39f91491f122d857", 256320],
 "audio/s062.mp3": ["f8a520dd2a7e5c4056320ed76ba2d52244d127aab846b32f265df081eb66c2ff", 242640],
 "audio/s063.mp3": ["68991d05247a13448a7cfad5e07fa3fbde61dd2b39f73e917ad3f8efb4a234ad", 244080],
 "audio/s064.mp3": ["b879e2f1acd193100dd96089b01db81a5137a0b001448c14f0865e29318b9937", 253800],
 "audio/s065.mp3": ["c3b5e826048bfc7df9e08ce71239f358994079e334fae533fc8b43c66134d61d", 244440],
 "audio/s066.mp3": ["2c3e36b86dc38674a013c8bf36427f7eb4efc38d74774f4937395b117ddaea6d", 251160],
 "audio/s067.mp3": ["80709d92179fd237da842ef6aa24c5a960ffbf72bf5c24263d9577a44f64065c", 244680],
 "audio/s068.mp3": ["f9523ec768c6ebbb5e0f6c7435fdb579edb265cc8ff1c8606e493ee39bbdf130", 245520],
 "audio/s069.mp3": ["3cfeb1c29168726aca476d639c8dde4e237ce4d9883707370195ae96341e5e12", 245640],
 "audio/s070.mp3": ["985dab8d40c77c9c881b29aaee20348e5d5ff8b41aa2b9edb66c16edbfa93885", 244920],
 "audio/s071.mp3": ["62d5346a8c690973f976089d75c13e9c0e3813e2b43b97b109e30f2469418052", 245880],
 "audio/s072.mp3": ["7ed4f6bd5027ed5a1ade4f7a3780aed2e26fec6e6abbafbca82b2d3ff0510d52", 238920],
 "audio/s073.mp3": ["afc4e640243f21fec6e5a5a6f9bb8e2eb500e90194acf33b226b88c86e895d7b", 250920],
 "audio/s074.mp3": ["501ebd1cc89664928fc049c05efc55189f479636e24987eea22dc079f3bf5763", 243360],
 "audio/s075.mp3": ["7c471742dc79e00dd7c5857560ad729da42e65efa3a6ac054811a3851468013a", 250920],
 "audio/s076.mp3": ["6562fda863cd84cf85d4901fbf359d7ab0ab538c3da9318cd79a398002b141c2", 236880],
 "audio/s077.mp3": ["349b57366fdbcc50d17281fd710892af1b0f3a3e61f04a0c1dc0e3e79477c41a", 246360],
 "audio/s078.mp3": ["767a581da09ec8ca8206c7dc819b9cabeef6ca290251e161096e2d0fd753d283", 249960],
 "audio/s079.mp3": ["d90c57e1cc42fe2b07a31db2f794ae8612f5aea01e93c973e8d706174fea1ab1", 249240],
 "audio/s080.mp3": ["61e08f05c3aa08169d39e22f78b3082d7ef4bdf3f7e6163b0a55e447defd75be", 236400],
 "audio/s081.mp3": ["6c0ad58b16ebba61cb3e72b648acb8d852f6a62a638cd00188f1d6aa067815e9", 249000],
 "audio/s082.mp3": ["d01463001d2a31eb391e8f3a7e499d4bf10999e2408b0daa2d6fc464059b40fa", 250080],
 "audio/s083.mp3": ["ffb69fbdc6a557982589ce9684c4f50288ffb3b29259dbd861b7b5b70eee6d28", 249480],
 "audio/s084.mp3": ["b8b3c21645e9b09ed36d09c7ef34c395ff5e2e891d4b89159fada88a3a668d10", 244200],
 "audio/s085.mp3": ["01a78aa7fa8d3fa2aae56a537693eb26f8cc39278a6409fb22ed4efa5532d3a3", 247320],
 "audio/s086.mp3": ["d6a00091f9fb7b5ac8d628fe850815346e370db5643a1ef21908402fb99440d0", 255840],
 "audio/s087.mp3": ["28795418ce3f6e773dcd8bbeb4519719240143aca62d847c61917c3a88807167", 236040],
 "audio/s088.mp3": ["a972cb17c84459a6f22b6413363af9ffd963936f7e8cb1fb53edef409d1b0f24", 238560],
 "audio/s089.mp3": ["ca85b60a678ebda44b106466e4b040e3b23d834b3575d0d64a8c67b5e5b13404", 258960],
 "audio/s090.mp3": ["7e24a1b0ca4aa4b7f76b6b9859a5b709f503aa72c3b7cb9351b757f69d885655", 247920],
 "audio/s091.mp3": ["e00e7d8046db340f5fdcb43239b7bc5376608fc900ec1b768593e220610b7906", 259680],
 "audio/s092.mp3": ["ef4e01d058c8bba4a58df3810b00d1b8fcdbd948f5002363fe8095ee580d44e5", 249360],
 "audio/s093.mp3": ["b34bed491950b906039994e0bdfa055f8628cc10a64850dcf1c7d0541a484d2f", 246720],
 "audio/s094.mp3": ["cd94b6ba9dc29dcee270d3954dd2e96cb1b55c92976315d0180949e46914d37d", 263160],
 "audio/s095.mp3": ["48b9e75280ec9371c8d0d5e4102b8c1f0a69078a3dafa3c3d92edf6d4e81d5a8", 261600],
 "audio/s096.mp3": ["be7d583b950243e639d34f4b6be2951e870ef1e98797fa95c1c99709665b82cb", 246240],
 "audio/s097.mp3": ["3688b6ed99b2827f041b2ecb460927ff44bf7604ab5cfd2a8f1ce54e536b8a29", 267120],
 "audio/s098.mp3": ["e1849e52dc7c8728a07de96249146cd61a6352c937910901b283116d08df3edc", 259440],
 "audio/s099.mp3": ["e12942c95daf075806152443303ece1d607d7c79a9a79f3af25bb11faf85fd17", 101640],
 "audio/t000.mp3": ["72545f415a4d169eb1780172a839bd34e0ef995e8ff3828d58c0f5612deb7915", 496224],
 "audio/t001.mp3": ["ec662c51b7537f3d7bb1b8a6211fac8e90eecbd26b5f0a5acdbda5aa2be1bb94", 495648],
 "audio/t002.mp3": ["627b40192724043116ed251ac101f600ae215c45c173a668482bb85efc9ca394", 482976],
 "audio/t003.mp3": ["6334352b24f72d792d1d3f5690a8ad4602824ba58e513c9ffc77fd55e14244b7", 489888],
 "audio/t004.mp3": ["992ece12aecaef1bc23ebc086e9d7286937b5a5715a8dc8e9dcdfd91a0b01e66", 490896],
 "audio/t005.mp3": ["f1fb01f820e36e24fae3e948f21d14406125405e2a964f00f0ca53b856b0758c", 489312],
 "audio/t006.mp3": ["b8f6395b396abd777bbf3831ff891d62c225dd49d3540ec78183f0ed9a0d7db1", 503280],
 "audio/t007.mp3": ["c9b9a93551506b1f468433cdfeffbf7ff76163961abd5f6963db1542bbf64e85", 502704],
 "audio/t008.mp3": ["c6a9261fabc9deb1aaaf0f8accca65e6c770f1e5bbda1bc938e86af89e398a02", 133632],
 "audio/t009.mp3": ["c112e7ebcae58549bff07107cc2d2347f22ef6d15fb1b119f71271d61dce8f4b", 244512],
 "audio/u000.mp3": ["d940d240674450563e79177b8937953af232ad310fafbf679051cd64973d640d", 193440],
 "audio/u001.mp3": ["6c39f52ff718a2ec3d3c7c694af309f67b771d2310d7f3e64daa4edf7d75fb8d", 191760],
 "audio/u002.mp3": ["16bcf4656828bd9a72279b1fbe70b7fa334aff7c9e929a1a1b10b0daa9e2e943", 203880],
 "audio/u003.mp3": ["8c2ad862a86ee6913e987b93797fe157a40ac834c67394cf53f269cb5e6c61a3", 220200],
 "audio/u004.mp3": ["70d17fdc3188b3edde9a1ef905e0e769cf515269d09c9f851fdb8fd552740bb6", 246960],
 "audio/u005.mp3": ["a607f586026df1b5af7122435dc6af6bb7397cdae5764859ce9124dd1e5f3aa3", 274920],
 "audio/u006.mp3": ["77c977c5d1c2368276c63c2f87b97e13d3e931d95b73d2f634a94946fbfeeee4", 311280],
 "audio/u007.mp3": ["be596e75a04e9cc5deefdfa6e115283ac99ec084b73808e504a1929d77b58798", 298320],
 "audio/u008.mp3": ["9e80e8adccff4367545e0ea38bc12f8e2aaa34d7aa2f54433a17f2d61f6ccd2d", 299640],
 "audio/u009.mp3": ["c0eb7f4f928af79e41b6012ce820b27535fea81a2bf093ae14d0c4e83dfabce9", 299880],
 "audio/u010.mp3": ["0ecbcb39e381cf69614570f88a2f789513b26faa816ce31306d2f2747446c1a6", 341160],
 "audio/u011.mp3": ["0121365d039df59832aa9939fcad59acb59cbe6c2732b293363c023b4c6d22b7", 353760],
 "audio/u012.mp3": ["3a7715b49a72a0477662cf470178ab857f0fcca184c82bc816a811d1fa20d7eb", 363840],
 "audio/u013.mp3": ["78cea1e375629f19734cc8a5a0bb4fd5187b4b97d4f0f5af67dfd73ec856b836", 354840],
 "audio/u014.mp3": ["4fb4b8332b201ca82d2a76acecf1469b594d1b3b28922ed736ff750590ca4485", 333600],
 "audio/u015.mp3": ["73d0e8cd89c90c8c17c0088ddbba1b1d57731bbbb652042166ce17034ded33c7", 345240],
 "audio/u016.mp3": ["7eb7f53292027925177b10af32de7ad93b96bfef058465df7749c5f4d41d2b82", 326760],
 "audio/u017.mp3": ["4b8491300a2c78e3ae2c29629a5a2f164568d2e92e855ca7bf809e37ba5478d5", 253920],
 "audio/w000.mp3": ["325ccdf47143b8906dcd615761689c54fae4d8ea279dee4153d64d1151873876", 537120],
 "audio/w001.mp3": ["4e8c324479291f888151bd0b0d5da64500b3ee55ffa1b72dff8d5568aa47f5c5", 568800],
 "audio/w002.mp3": ["c23a2ff6970bf5d005fe4944b0bca3e76c26037e1d1b4ce39c3a26350eadb148", 557280],
 "audio/w003.mp3": ["f66e928c233b74741a07742b7f62404c698cf65061be07ebd45a8e305a6a46fb", 589824],
 "audio/w004.mp3": ["2bf24c1291f2ed1df79a5e259e45035c481f1ff80a6373bfdd628cde9bce0804", 557568],
 "audio/w005.mp3": ["969610a1f5900539a115d711da503db13f8f2d58aa5787809874be4a44914abd", 588240],
 "audio/w006.mp3": ["5e0a9f6d5e4142a5768b6a2349428bb0115439b860d71cb1c249286615d7df01", 587088],
 "audio/w007.mp3": ["90769ff45f89b8f1e4abf93dfa7a7a66512bcf81c2c9e2555970952906c429cb", 586512],
 "audio/w008.mp3": ["8ed8d5caecb825cc3782458bb00d5c724f291b1d7152bce9b13200099bfec74b", 615744],
 "audio/w009.mp3": ["b8efc5e325cd8b4bab057febd8b487c2b13ffa9f8299045118366215d4e034c9", 603072],
 "audio/w010.mp3": ["3e06188f66e582f6a31879026b9020426d5915823c9f5ac3ca8dcf6a2a0e3cc3", 592128],
 "audio/w011.mp3": ["344908a84d291a9bd24196f94485faf48fc173aea0d97cd08207c500a0d932c2", 604656],
 "audio/w012.mp3": ["056fe62c61ac2c842009f547d0931d7f48e43509cb3c9a2b48dc4f44c38619ae", 596304],
 "audio/w013.mp3": ["ecd7081e9763bae3ed1f84d46aed594b639bd294daefd106439b0706f36ff3e8", 613728],
 "audio/w014.mp3": ["91db82607cef0d5481fabc482fe44686cf1c1560026fb9ec931c19a6137571d4", 607968],
 "audio/w015.mp3": ["7fc50bde2b5dd274e8336ab62919ebad7008418142419fc5f14474e6e2b69be3", 623088],
 "audio/w016.mp3": ["7cd3f0a75044e529defdf5f61aefdd7694eff45c9804aa68bf882924acff9905", 620352],
 "audio/w017.mp3": ["b543543df2c56f70c55806c6245b343e13694c8bc17dde09f296bfd047acdabc", 609552],
 "audio/w018.mp3": ["3529f9c53f6e2d81cfedd2bf0047424967992ad5fe9cd362b3881ae48c891dfc", 612864],
 "audio/w019.mp3": ["63f2ac1690ab3e631f371461d9c190fb96cb501efb1f1649f98c2228218729b4", 601344],
 "audio/w020.mp3": ["29b954616afd8e34551b252b969f61e82039cc9876a04b710819d21b2648e99a", 610704],
 "audio/w021.mp3": ["a8fc1768acbfc4fab26850f8dba4b7af0fa958799b9c17ccc8b7a8511b8aaea3", 616752],
 "audio/w022.mp3": ["5f7ed5b6c169b92f97cb8d35860eb524224d70ef43f1f8e6940614d94305e97f", 601056],
 "audio/w023.mp3": ["fddbb02524367883af7db63eeef6b2c2e1df0678461e25033c3c2086f4ec58f5", 607536],
 "audio/w024.mp3": ["c0085be7c2924648c66daf46a0067d5181b20c6a3dd0ba7d611107705e851fd0", 625104],
 "audio/w025.mp3": ["6537802a0e70d1cfb597bc7de5bc53a75bb576f22ea148be89d1fc229ca05271", 547488],
 "audio/w026.mp3": ["9da1837c2072c21f6bee8575582323a6eb32e9a4c90291bbeee64f083b5a26bd", 299952],
 "audio/y000.mp3": ["31453f35d6631ac88ae4e1e1bc5dbad5464ee2760c4224127f8f965c05b59a1b", 411120],
 "audio/y001.mp3": ["5535780842f4b2279a49f81bb62f3897c95a7d45e16f13078bbdf3b99e34ac80", 400320],
 "audio/y002.mp3": ["70b815d47241d3393a573af5e93cfac87a118932c5c60db79ecf0e15d833c5c4", 384912],
 "audio/y003.mp3": ["b96512eefa3ac0db7b7fdd4085c8104171965eee53304366671dc4791b072b66", 378288],
 "audio/y004.mp3": ["8a4fb7def1fd377cbd9ad726b074ae92cbe0dd6c70d7eb194f240a28191ac8e0", 14976],
 "audio/y005.mp3": ["fc735d94a685254ac18b16bedc3474125585d6f774362076684ef0023c18da49", 124272],
 "audio/z000.mp3": ["96f276263067f7efc90841ff82115d4ec4671a7459bd90f8a7764afd0147036f", 45216],
 "battle/assets/anim.webp": ["1838c51285c38c035e18105b99de36593f21e954a1002bd043812fb1c6ea0b82", 896384],
 "battle/assets/banner.jpg": ["336d1f132d0fadd8c5840eb6421987bae13aa579aa868b2056ae40e7c2804228", 35980],
 "battle/assets/cards_ham.webp": ["e6f61da055454bb3e641c4e36335432dea18657e146328c892371bf2565dd061", 358824],
 "battle/assets/cards_idf.webp": ["896287dbb45e5d1d7a128511c914ea4d5318129226f07053c5a4a8903e43bab8", 368540],
 "battle/assets/cmd.jpg": ["f2fde33122bca6efb55ac22f70e82c5c05e006e429646ba2823b6bbac2fc29ce", 7208],
 "battle/assets/decals.webp": ["7293578a15ddc19f461ada3e00fc07fca1e50e1476a7edca90d02ecb9e1b352e", 34468],
 "battle/assets/fence.webp": ["3c71fcaab869e25f9485afed5cecef00654bfc8cf8ffe10106c7bc5765129225", 2948],
 "battle/assets/fire.webp": ["79793dc1b70896e3e5783d0a20844fe098cf9efab2e723e82e7decbb0fe6750a", 423446],
 "battle/assets/fx.webp": ["f2121711879ea05dd6d9a8330a09463ab373e194b81677c195d4e042ab119556", 376056],
 "battle/assets/fx2.webp": ["4a7318c9692a71e7f8e0e4647313902c2d9dd0dc25388bd6d6f9a120007876b3", 384570],
 "battle/assets/map.jpg": ["2f529c2e25955a981efca528f9616c20b5043b48f6a134873b93fb93be821b64", 649528],
 "battle/assets/map2.jpg": ["051945520fdeb29621dc4503d9db7526a951b3d23cbe470f515d0dc1feca84ec", 445175],
 "battle/assets/map3.jpg": ["da98daf1c6d196032f09cb22462823b1a0faed8d19fcaf5ea96b8f0481b00faa", 425739],
 "battle/assets/map4.jpg": ["0c9f83f9b0101108ebb269cc0424c98f3de7efbbc7f20c62ea64cfeea5ec7ab3", 426315],
 "battle/assets/proj.webp": ["389f14e02a11541ef0f82ebbecd1de4e108af33f158acd612a0ccd0bf66d63dd", 14778],
 "battle/assets/props.webp": ["4fe098d7cc5c5996fb61c319fab7ff3af918a1dc09dfb9b84c1f185b795356c1", 124086],
 "battle/assets/res_loss.jpg": ["743f0b5972570bfff6343f85ef01e18a44ba0e10054500476c5206af6dd7c2f7", 40566],
 "battle/assets/res_win.jpg": ["5b3b77b0d276b9f7af80e8f1c8e2778a785316815f9d13b52875ae2cdb237abd", 33901],
 "battle/assets/struct.webp": ["b7cdba52d81f6c293580bf5f3f61b465694cb6d71f5c425c7033f3deea29aed3", 268534],
 "battle/assets/title.jpg": ["eac3d4d3ffc2265411726d0b34fcbd1115d72f2455a6aeebad5dbef824479b9e", 169120],
 "battle/assets/units.webp": ["cad2916ea79fcac6c291608cfc0ec78855cc860940ee3edc6ef21a94fe48b103", 214058],
 "battle/assets/units_act.webp": ["6c71dde1409a1d107d7b9a1f908421e918be55ecd01b12a098d5074d40980f74", 179244],
 "battle/assets/veh.webp": ["d8907665bcb20bc697c473c2b463abb20187b3e87f4b61aa6a004b85d8c5deff", 51366],
 "battle/assets/veh2.webp": ["7264464ace65bf16fa6d2181632e4e35c78fdad45525a34062e5b7fa4c853f5f", 74260],
 "battle/battle.js": ["ae209919d310d7e2464f29b7000d3f15d8e695cba461f087f8569c65b13d93a9", 463622],
 "fonts/barlow-condensed-latin-500.woff2": ["31ff5e6e96a096fde4d78bc838719e69b093db2d0b062b96e423c065a6d1b2b1", 14680],
 "fonts/barlow-condensed-latin-600.woff2": ["5bc49d41f32810a114765314392332ce2acae2276635eee265a50319a12c1b49", 14844],
 "fonts/barlow-condensed-latin-700.woff2": ["e3e520cb7468f2efd60bc2ce96694567c3312f4ef414fffbe605e3ad146b24e6", 14888],
 "fonts/barlow-condensed-latin-ext-500.woff2": ["f8ec026d88a29e8d6a920c82348d90d08200a771e7763c5888376e407ac83a8f", 9188],
 "fonts/barlow-condensed-latin-ext-600.woff2": ["a2f92ada1d0eaf10dd83b11392ea389c039aa78f6e17418fc062c23f0ba78438", 9236],
 "fonts/barlow-condensed-latin-ext-700.woff2": ["0c1655655b5a1fa18382367f471b943c8e009c5cf36a3898433babd92fc606e2", 9328],
 "fonts/barlow-condensed-vietnamese-500.woff2": ["864c709d407bcd818c900149400a94194c9e8d3a25b16f9ba1353430d1bd88ec", 4556],
 "fonts/barlow-condensed-vietnamese-600.woff2": ["50c25f3210bca008b36809e4f3f964fc4acab82e07a27d099b14c378ea58bf5b", 4628],
 "fonts/barlow-condensed-vietnamese-700.woff2": ["960aaed3bedcba7e3f7aa0b0d619339e5d0de4161218a5a46679ea1010ad2bbe", 4612],
 "fonts/barlow-latin-400.woff2": ["7a686e76312866b7d506c103e51a829d4c96a0b4576835128d3b7b53801c095a", 15656],
 "fonts/barlow-latin-500.woff2": ["80e7dc5605dd451bb9b092d7f46704f08bf39d2866cb981aa8caddc016716aed", 15640],
 "fonts/barlow-latin-600.woff2": ["488b58098126c00b8fa77f4d58b0a4bc982e81e4c83323c1a73d9f1a67c15971", 15832],
 "fonts/barlow-latin-ext-400.woff2": ["bac411df68fa3d93ee4b12309c4df075c791d0390b536ca8d803890f889b76b4", 9632],
 "fonts/barlow-latin-ext-500.woff2": ["7985f1abf1d07b81181090dffaa1f7c3dde03eaa524d41e5bebd39ea5d3090de", 9712],
 "fonts/barlow-latin-ext-600.woff2": ["67dfa555a72fdd7506b4e9a97e2b0307b6b15e3d689ef4c372ef47a0597d94db", 9888],
 "fonts/barlow-semi-condensed-latin-500.woff2": ["7e400671b95dd3daff340ce3d48e04d10c617c24bb773136270c697d7360408c", 15760],
 "fonts/barlow-semi-condensed-latin-600.woff2": ["6850e108c9e552f6f6e5fbce8aabee3eea301936a9198fb470626beda8c203c0", 15960],
 "fonts/barlow-semi-condensed-latin-700.woff2": ["bc8aadf92982fed8deaee6118c0c301fe3c0cf2890d168c6881de95bf80abcf7", 15784],
 "fonts/barlow-semi-condensed-latin-ext-500.woff2": ["7347ceeaec59c7eca7a3df43cf7876f6ff450e1705c261a36a799b0c7497c42b", 9712],
 "fonts/barlow-semi-condensed-latin-ext-600.woff2": ["9689d43d64bf457b3b3e5cc406cf89def0c444481134aba7dbd380247add5d35", 9748],
 "fonts/barlow-semi-condensed-latin-ext-700.woff2": ["16ae651d9be3a8af22397061ad26d535956cdf04c014c9729528776b7865b286", 9828],
 "fonts/barlow-semi-condensed-vietnamese-500.woff2": ["c1cfdc6764f3491909f871d9b28e3b745fe91a9df93be5a6a644ca3138324572", 4772],
 "fonts/barlow-semi-condensed-vietnamese-600.woff2": ["8b447d483ba08d90d060590d3a679a6231aeb1b3d37d91fba8ca17443d1ca05a", 4936],
 "fonts/barlow-semi-condensed-vietnamese-700.woff2": ["ffb00007efd49557c58c64d3b4ca5bc3ab4b24e449220f7d72b982abeef3a088", 4892],
 "fonts/barlow-vietnamese-400.woff2": ["3dd62fbbcd748024be8d57b0d9d72c0d38b07b35024daad7f108c4f348c34fdc", 4624],
 "fonts/barlow-vietnamese-500.woff2": ["2e9076077ee0824f953a795d32ba020651bf1b55d8d981b1b94c12fa03a95d8b", 4764],
 "fonts/barlow-vietnamese-600.woff2": ["95da6188105a522bc7a736fac7869b531eaedd9e1ed7efaa318547c87cdaba09", 4800],
 "fonts/battle.css": ["f7749a75edc6eacc3159e11648580796713f52fd40fbda3236d575e4f17b460d", 6858],
 "fonts/bricolage-grotesque-latin-ext.woff2": ["e9da3d62d225c10673371e98f0d16030ce007c65c5d7bc6461cdcd3d3c78235f", 30748],
 "fonts/bricolage-grotesque-latin.woff2": ["7f7c2ed04436c9404a4fcfc61fa6ac600ba2adc2113045b64d2fcb575807d8e8", 77280],
 "fonts/bricolage-grotesque-vietnamese.woff2": ["9a128ab001c24b067295d8345843adafbe718773f34b8b2f174376435513d2d7", 12996],
 "fonts/fonts.css": ["318f0a689aa396863e8c532670f0027b764f33d6c7556f983506e766cf331949", 11575],
 "fonts/frank-ruhl-libre-hebrew.woff2": ["882f7b8caedc3a52b54d8d848851c199e9f9e5dabda79928d1290082aa5e02bd", 18760],
 "fonts/frank-ruhl-libre-latin-ext.woff2": ["2bee6eb093cac799c4d4fafeae8a054b2c6acdd000dff16facbead136b9c9f75", 20896],
 "fonts/frank-ruhl-libre-latin.woff2": ["45643b397ce1fff9d37096392e3662d3cc6a4e1dd98748c93e32b2c8a20336f1", 44272],
 "fonts/fredoka-hebrew.woff2": ["4eb357133c42c52eca85b20cf43c0bb0e7d4d2febb53a6ed6b28bf5d7673cce7", 8776],
 "fonts/fredoka-latin-ext.woff2": ["337681f6b85d3ea22d9dd48c593d32a3a2588755a76ad9e3a4c64d014db51db1", 4564],
 "fonts/fredoka-latin.woff2": ["27d49d7c8362279bf81267c615481f4be9548d7568d58889aeb1a6395dd6c070", 29704],
 "fonts/harbor.css": ["8caa81ffc2114fa8940d0c9cfd37581e51ea36a0edde39875339975faf6954f8", 9023],
 "fonts/kids.css": ["8f41ec6b8ed6495d9ddcb6fb6e4141357d0e64c6c3c019b54cb549daf72a0aa7", 3291],
 "fonts/rubik-arabic.woff2": ["fa1623ef550cb4742dc8a7449d30385f9ed0b453e85eb9c49b07c3dfcf945540", 32480],
 "fonts/rubik-cyrillic-ext.woff2": ["79891522e6f702d4f365da6048b12acb0b453dd7b0705a431f2b10f4400896a4", 12288],
 "fonts/rubik-cyrillic.woff2": ["963fc62d2cf3e59e6f338db71b85b5ea86dd009fff859116d51a31a9b98d1d30", 15108],
 "fonts/rubik-hebrew.woff2": ["e59af50ac91644907bc91d5a94bfa3be3ec32eac618fa4f841862507b21586ae", 9352],
 "fonts/rubik-latin-ext.woff2": ["b11446f4d0b897435488492cdc6cd612f33748e2b010ac79eff74ea861cf8970", 19288],
 "fonts/rubik-latin.woff2": ["99ec7ccb40cf143f977c893649deece6cc2dcc7c0ff82ebf84b6584090f207ea", 35324],
 "fonts/titan-one-latin-ext.woff2": ["afcf08467f24f4cb4b7b70c6892495c8795d0cf189d51f845a66017816e3605e", 6040],
 "fonts/titan-one-latin.woff2": ["f5f3f60e9246f7e78242697ef18f1fa78467dc4135312208b693e33678e78c4c", 10732],
 "harbor/index.html": ["242391211dd9c4da50b11f172d601a230b252098c7bd30a74c5121496f505035", 1016748],
 "icons/apple-touch-icon.png": ["362607d7cac775b296fbd8c2f537e4230a81bb704a95c0eeb14240519ace7572", 8958],
 "icons/favicon.png": ["41495ac5ca2702de54deed4aef9bdd0a79608eac6a7e8cc37b77a638dbc294ec", 1701],
 "icons/icon-192.png": ["cab12ca6fdcd91c90e1cd4936325776967ac393ecd3e6835f84efc105a5efda1", 14144],
 "icons/icon-512.png": ["7795e38db8839d19a4a64d55f0247dc8883f0f69073f21b4653494175115ed61", 41836],
 "icons/icon-maskable-512.png": ["747cdbcd857034ad23e749a4e42ad385808e8db0291a1d6835c4c2d732755f4f", 23903],
 "icons/kids-192.png": ["052c17171b89b24110556d052e5caaad57469b082489186411ad2fe8226be2ab", 31822],
 "icons/kids-512.png": ["f406206a8e8dc32eac17f575ee22eebfe0c7269366bc43e1f5c673c5529c3137", 107210],
 "icons/kids-maskable-512.png": ["1791b0d13dd145a716c6878d1a403c75d5d2bb0ea7d3d359f0998e4df0111bcf", 89797],
 "icons/kids-touch-icon.png": ["69cefaa63f7fd1aa2218647433f5278da81c92c4a11b818cfe0b1b948b6255d8", 24790],
 "index.html": ["0a942d0dffd58727179f1294a6317fdcabb7ed9a6bead5063ec04538c7bc81b1", 494589],
 "kart/assets/amb_beach.mp3": ["961353978c733130d90aaf374a3b58aae9f3062346911bcc66b2c92a6dcfb16e", 65828],
 "kart/assets/amb_crowd.mp3": ["dc6b6a63b95e2fb209eb72de807bec1f8f965c6b1bb0e39459ffa528a8aec991", 49946],
 "kart/assets/amb_forest.mp3": ["8e66d3bfa1b01f40b2ef01df9b9f93047888ee06fc0f527ec1a79976299449c7", 65828],
 "kart/assets/amb_sky.mp3": ["58dc923deb7db7c849c11e50ec1e3b1b60850ed3825e435232d1bc7919dab4ad", 65828],
 "kart/assets/animals.bin": ["032f01bcb754cdd33cf6c7eb85f6fe5cbfa24504f58df20c2119d1a0c8ce7d64", 598546],
 "kart/assets/animals.json": ["84d9aa4a023809e7e887a95f826b28df74eb6ba5e4e5b42d8507b88d359e0f4d", 69878],
 "kart/assets/fruit.bin": ["7a18ec31cf3c443c7ce395f41feab1ffeb3b69e805ba9efdaf3aadd559d74f61", 138082],
 "kart/assets/fruit.json": ["cf2b2b1388c4a1113d4ebb5ad7b3a7275e3fc2e238982f5fbad4a9634dce7c39", 5460],
 "kart/assets/icons.webp": ["2051e40d868a0def1df2f17d089730892845e3df8c437bfbfa4c5957729cfb2b", 345812],
 "kart/assets/items.json": ["8d1bbfac8686372cc227ae7f7d1c82e44d86d110b6b063fea87c8553e190d236", 1401],
 "kart/assets/items.webp": ["3bdd960f7c3e7ea2972525f0dd95a5914f8e04ecb1b39a9f7eeb0179432d3cd0", 343262],
 "kart/assets/karts.bin": ["3640b93d0ba48f34b45c4753d7fdc635d1e9d0d7013550c025cfe390ca4a471d", 1006543],
 "kart/assets/karts.json": ["2fd4e3cff3acb79e0958be401c9f8552b4fe31300426944fc934adfe470b0765", 50948],
 "kart/assets/music_beach.mp3": ["ed098e94204cf58266a9927e06931140977192709527e55d4cf916150d3cfea4", 1070445],
 "kart/assets/music_forest.mp3": ["c30194fa839e3b714c5b5b90a5b1ab0925d405d1fbecacf648abdd162870a7ef", 1105554],
 "kart/assets/music_home.mp3": ["aa4e86795cb438b1315a457d0820809042d2b2c5822f53a4d5440c5178165f16", 1018148],
 "kart/assets/music_show.mp3": ["a699fd364f532b34d49ed4193064b927477603bff07b286c8130fd952f0305ba", 900023],
 "kart/assets/music_sky.mp3": ["278c2d1e5aeefa205c2a29602a03ca032c1b57e2df1377efc5b2a1652cd4c839", 1156023],
 "kart/assets/people.bin": ["4ae12870f66821d113974c5a20f1fb4d4118b411acfa1383992365ad5cc58ef4", 848618],
 "kart/assets/people.json": ["05e65a5650eba1af270f9f59cb0635d2276f5083cf4e9350437533e37aad9329", 18799],
 "kart/assets/pics.webp": ["3b4cf3e182dd6bae193b9d702714adb626e5024850d94d79518775fa46a57c8b", 1057616],
 "kart/assets/sfx.bin": ["84646f8ebdd5c71d5b599acff3d43c8d93d3de96c1f8e6760e2fa7f1ac7e704f", 884660],
 "kart/assets/sfx.json": ["78e6781f3f997430062d18a81213ea54a3046d506a1d8bcba900884045087c67", 1676],
 "kart/assets/shouts.bin": ["308f1e8fc21de8f512edb31130e15615732f11509218beca4ba19166d192a959", 362715],
 "kart/assets/shouts.json": ["f94a924ce4fb9d77f611702a3f23feadce6dac8900ab222bb63e6d7705d61801", 4460],
 "kart/assets/voice.bin": ["49752147a5f55dd19c442ba66e812780057d4dbf3e83504ac23d3073e2f02c4c", 1454640],
 "kart/assets/words.json": ["75cbae62efd032229b3aa937fb703168731d7ea9fd75090425c0f51190704391", 38801],
 "kart/assets/world.bin": ["4d1a5dc6784a4ba9f6533b61fcbbb3bfa1119b8cb54403e0b786423ff144dbcb", 758261],
 "kart/assets/world.json": ["53860a523e602360c9dfc65eda305c3af1de2313c571f0bdd86681e2d456f995", 51833],
 "kart/assets/world_beach.webp": ["1441258c222f979acd06c518e3211f5dd0c636920a005aae06c456da7ac77d7c", 38998],
 "kart/assets/world_forest.webp": ["b7f0a71a2c027630f95506347a40e11b6443bac47236225542e8a20f91df9b6f", 47660],
 "kart/assets/world_sky.webp": ["80d33f76a6601fed471278a032e5d7f6b2e384044aeda2e31ad7309ffbea08ac", 38750],
 "kart/css/style.css": ["756616813a6e0de19594687fe82451994d4f086a14019a36ab46afac9e34a2ff", 60512],
 "kart/fonts/fredoka-hebrew-500-normal.woff2": ["e55736f8bb9eea2eb30d7f1526d630ee96bbd4065ca6c3c78193e8896a942f59", 5148],
 "kart/fonts/fredoka-hebrew-600-normal.woff2": ["7521b23981c7dc8a240d4cd1568e299bb2b591693b185e30fcb726fc118d6c6f", 5188],
 "kart/fonts/fredoka-hebrew-700-normal.woff2": ["8db0c34bbf298aad8c4ddfe6eda5769822c4e15f5633d189d7840af6a5aa4a6a", 5012],
 "kart/fonts/fredoka-latin-500-normal.woff2": ["7d76e44a94b02894b384fc98c124ccf521d8460bf0e0bbe31c1b6b4be6099620", 16248],
 "kart/fonts/fredoka-latin-600-normal.woff2": ["b62f2898de150f019961f4884a49f83dcd2ce74375be5e0992c594ebb8f30294", 16468],
 "kart/fonts/fredoka-latin-700-normal.woff2": ["ee61b48acab42fcfee4e1c398b03bbae7e09d1be8471779c440a97dc85118c16", 15900],
 "kart/index.html": ["d5d2fdf325f531ad2849e7bf133206d3a6b98c7f43e3f3815d872c6148ef9a19", 3250],
 "kart/js/catalog.js": ["777105263d40878933f63e1bba1b2581db88f98ef1d784ed9a56252047622221", 11132],
 "kart/js/face.js": ["0c8c42bd1aea0cda1a7d146257cf15606b5da3bffb136a8da5fadb0d9244e0b0", 6529],
 "kart/js/fx.js": ["1b7c0f6f236033515ab35e4acbeee201a22fc74c0c69537006d3717f6eb81d5c", 21054],
 "kart/js/garage.js": ["e89c3045aa5b52de57a817c7f35c70904ac03e555f71b07495891bba7c6e7140", 15900],
 "kart/js/light.js": ["53907b970108cbd5078de70b211a2d475a274d32fd36b544dc6617ca88dd0ffc", 2711],
 "kart/js/main.js": ["6fbada01c7dd5fe9e703a0b2ac1a77eccd6012ed892b9de104fe9eb190d5fec8", 23738],
 "kart/js/post.js": ["0c05b346173e06afe3af79b411f6ab205fc79a2c50de8ee44a87ea3f1252c051", 6600],
 "kart/js/race.js": ["c2a26152ce0b57609968d913546299ce6a19a70c841b10a48fd46235128c4bd8", 40210],
 "kart/js/racer.js": ["5f17d4d161e77f5ba929bcd666d7244641778389fd61b071584025ef46abbf6a", 17778],
 "kart/js/save.js": ["c9c9f8d541d1e236d0dbeac0f0f5d994f82ebc8de1168fd744e8b6fcb39bd1f6", 11016],
 "kart/js/sim.js": ["769c9a4f838f59e4d7dfa184461dba5beeb449fd700a9e10b733cd2c6adcb602", 31586],
 "kart/js/sound.js": ["567ba5e02d2479f4c04336a7b65242069a4bb41b7a1ecd23140b6b7c9fe49995", 10372],
 "kart/js/stage.js": ["c1db83caac11d83077d0ea31d7f67155a4a6c2a44068df01791bf7bdeba5645e", 14346],
 "kart/js/throw.js": ["1cfa7ea63d5c49721a186b683755e4c3a545ae5412a1d63a83243db304b193f3", 6866],
 "kart/js/toy.js": ["cf9604683185ca6ec41fd77674c0bc9d213d043c2984f2fec06565791327c4dd", 16082],
 "kart/js/track.js": ["f78351a036bb00f50bd3227b8a5af4ddcf96f93ff8de035ec1d6d13e4f719085", 6759],
 "kart/js/ui.js": ["0293f9e3dcdec466e5ed45bec5aab98ed867943ddefb156ae7ba737cd43d6a51", 34491],
 "kart/js/words.js": ["f9a4f8548a8e35039e519ecdf0a39a03956f3f670b59565cd40262e9373ae5e0", 5460],
 "kart/js/worlds.js": ["a63e4686c9fb388daeda83e73796a010c0bfadf99677f26df573486c53123c8d", 55072],
 "kart/lib/three.js": ["08fd7545d13d2c7fb65ab691530a802dafefd638596501854f267d0fb13c39e7", 691648],
 "kids.html": ["bd6b692833a7757cbcdb4d2b1040356b53839993782e75f18480de693ac70840", 15640],
 "kids.webmanifest": ["75cbd890baf4674143b718b63cabc754c8891caf3298eb3e595311694e3adccc", 617],
 "kids/dress.webp": ["dc76d38845570d46c034c12c4b6e2a3536bce55621d2b7c2d6d225360f179793", 806506],
 "kids/kids.js": ["3efd0b4f1b4f599f7624d7c3f17e20e8424ff3960550a4f35c909af57084ce49", 385274],
 "manifest.webmanifest": ["1c61f0ca4b7c43c15ed1ed87a2879c4206e26eb2543313356c8b7c0418ba564c", 785],
 "stories.json": ["9d1d2f5cea89352f784a539964ca46ab8c2a40b8809bdfe263e6af14fdef5bdf", 147513],
 "words.json": ["a17dc23dcdba9f783ba9176fedc27ec2cee6d85b39e930bf11632c700bb0298c", 835433]
};
/* file ending -> content type: the answers come from the cache, not from a web server */
const TYPES = {
 "bin": "application/octet-stream",
 "css": "text/css; charset=utf-8",
 "html": "text/html; charset=utf-8",
 "jpg": "image/jpeg",
 "js": "text/javascript; charset=utf-8",
 "json": "application/json; charset=utf-8",
 "mp3": "audio/mpeg",
 "png": "image/png",
 "webmanifest": "application/manifest+json; charset=utf-8",
 "webp": "image/webp",
 "woff2": "font/woff2"
};

const SCOPE = self.registration.scope;                 // ends with "/"
const SCOPE_PATH = new URL(SCOPE).pathname;
const CACHE = 'two-words-hebrew:' + SCOPE_PATH;        // two copies on one host keep apart
const PATHS = Object.keys(FILES);
const KEY = new Map(PATHS.map(path => [path, new URL(path + '?h=' + FILES[path][0].slice(0, 16), SCOPE).href]));
/* The sound packs and the car game are most of the weight, and the first lesson does not wait for
   them. The page saves them after the start (the boot script in index.html): a worker may be
   stopped at any time, a page stays while it is open. */
const isPack = path => (path.startsWith('audio/') && path.endsWith('.mp3')) || path.startsWith('kart/');
const CORE = PATHS.filter(path => !isPack(path));
/* The sound first, then the car game, as on the page. Each from the last to the first: a page that
   is still saving goes the other way, so the two meet and do not fetch the same files side by side. */
const isGame = path => path.startsWith('kart/');
const PACKS = PATHS.filter(path => isPack(path) && !isGame(path)).reverse().concat(PATHS.filter(isGame).reverse());

const hex = buffer => Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
const typeOf = path => TYPES[path.slice(path.lastIndexOf('.') + 1)] || 'application/octet-stream';

const FETCH_MS = 120000;                               // one file may take this long; a connection that hangs is given up
const PAUSES = [800, 2500];                            // and then: a file that broke off is asked for again after these pauses

/* One lost file on a weak wifi must not end a whole install: up to three tries for each. A
   connection that hung for two minutes is not tried again here: the next install goes on from
   what is stored, and a browser may stop a worker that takes too long. */
async function fetchChecked(path) {
  for (let turn = 0; ; turn++) {
    try {
      return await fetchOnce(path);
    } catch (error) {
      if (turn >= PAUSES.length || (error && error.name === 'AbortError')) throw error;
    }
    await new Promise(done => setTimeout(done, PAUSES[turn]));
  }
}

/* Fetch one file from the network and give its bytes only if they are the bytes of this build.
   The address carries the sum, so no cache on the way can answer with an older file. */
async function fetchOnce(path) {
  const [sum, bytes] = FILES[path];
  const stop = self.AbortController ? new AbortController() : null;      // an old browser has none: then there is no time limit
  const timer = stop ? setTimeout(() => stop.abort(), FETCH_MS) : 0;
  let buffer;
  try {
    const response = await fetch(KEY.get(path), stop ? {cache: 'no-store', signal: stop.signal} : {cache: 'no-store'});
    /* An error answer is read, too: while three answers marked "no-store" lie unread, Chromium sends no more
       requests of a worker, and the next tries would wait for ever. */
    buffer = await response.arrayBuffer();
    if (!response.ok) throw new Error(path + ': the server answered ' + response.status);
  } finally {
    clearTimeout(timer);
  }
  if (buffer.byteLength !== bytes || hex(await crypto.subtle.digest('SHA-256', buffer)) !== sum) {
    throw new Error(path + ': not the bytes of build ' + BUILD);
  }
  return buffer;
}

/* A fresh answer made from checked bytes: no redirect flag and no header of the host is kept. */
function stored(path, buffer) {
  return new Response(buffer, {
    status: 200,
    headers: {'Content-Type': typeOf(path), 'Content-Length': String(buffer.byteLength), 'Accept-Ranges': 'bytes'}
  });
}

/* Run task on every item, a few at a time. The first failure stops the rest and is thrown. */
async function eachOf(items, atOnce, task) {
  let next = 0;
  let failure = null;
  const runner = async () => {
    while (next < items.length && !failure) {
      const item = items[next++];
      try { await task(item); } catch (error) { failure = failure || error; }
    }
  };
  await Promise.all(Array.from({length: Math.min(atOnce, items.length)}, runner));
  if (failure) throw failure;
}

/* install: everything the app needs to start. One failure fails the install, and the worker
   in charge (if any) stays. What was stored stays too, so the next try goes on from there.
   No skipWaiting here: a new version never takes a running app by surprise.

   A new version (a worker is in charge already) saves its sound here too, if sound was saved on
   this device before. It may start with no network, days later, and it drops the older packs
   then: without this, words that spoke would be silent. In a browser that shows the iPhone hint
   no sound was saved, and none is fetched here. A device with no room left for the sound does
   not hold the new version back: the page says so, and the app runs. Nor does a file of the car
   game that does not come: one game must not keep the whole app from its new version. The page
   fetches it later, and says until then that something is missing.

   At the end it looks at the cache again. An older version may have started in the meantime and
   dropped files that were there when this one began (see activate). */
async function install() {
  const cache = await caches.open(CACHE);
  const savedNow = async () => new Set((await cache.keys()).map(request => request.url));
  const save = async path => cache.put(KEY.get(path), stored(path, await fetchChecked(path)));
  const withSound = !!self.registration.active && [...await savedNow()].some(url => /\.mp3\?h=/.test(url));
  let full = false;
  const leftOut = new Set();
  const savePack = async path => {
    if (full || await cache.match(KEY.get(path))) return;   // the open page may have saved it meanwhile
    try {
      await save(path);
    } catch (error) {
      if (noRoom(error)) full = true;
      else if (isGame(path)) leftOut.add(path);
      else throw error;
    }
  };
  for (let turn = 1; ; turn++) {
    const have = await savedNow();
    const missing = paths => paths.filter(path => !have.has(KEY.get(path)) && !leftOut.has(path));
    const core = missing(CORE);
    const packs = withSound && !full ? missing(PACKS) : [];
    if (!core.length && !packs.length) return;
    if (turn > 3) throw new Error('saved files keep going away');
    await eachOf(core, 4, save);
    await eachOf(packs, 3, savePack);
  }
}
const noRoom = error => !!error && error.name === 'QuotaExceededError';

self.addEventListener('install', event => {
  event.waitUntil(install().catch(async error => {
    /* No room even for the files the app needs to start: the open pages say so, and stop trying. */
    if (noRoom(error)) {
      for (const client of await self.clients.matchAll({includeUncontrolled: true, type: 'window'})) client.postMessage({type: 'full'});
    }
    throw error;
  }));
});

/* activate: drop what this build does not name, then take the open pages. While a still newer
   version is being saved nothing is dropped: its files are not in this build's table, and it
   would start later with a part of them gone. That version drops what is left over. */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    if (!self.registration.installing && !self.registration.waiting) {
      const cache = await caches.open(CACHE);
      const keep = new Set(KEY.values());
      const old = (await cache.keys()).filter(request => !keep.has(request.url));
      await Promise.all(old.map(request => cache.delete(request)));
    }
    await self.clients.claim();
  })());
});

/* Part of a stored file, for a request with a Range header (players of sound ask this way). */
async function partOf(hit, range) {
  const found = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!found || (found[1] === '' && found[2] === '')) return hit;     // several ranges: the whole file is a valid answer
  const blob = await hit.blob();
  const size = blob.size;
  let first;
  let last;
  if (found[1] === '') {                                              // "bytes=-n": the last n bytes
    first = Math.max(0, size - Number(found[2]));
    last = size - 1;
  } else {
    first = Number(found[1]);
    last = found[2] === '' ? size - 1 : Math.min(Number(found[2]), size - 1);
  }
  if (first >= size || first > last) {
    return new Response(null, {status: 416, statusText: 'Range Not Satisfiable', headers: {'Content-Range': 'bytes */' + size}});
  }
  return new Response(blob.slice(first, last + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Length': String(last - first + 1),
      'Content-Range': 'bytes ' + first + '-' + last + '/' + size,
      'Accept-Ranges': 'bytes'
    }
  });
}

/* The app's own requests for what is not saved yet. A new version waits for as long as this worker
   has one of them open, so all of them can be ended (see {type: 'leave'}). One stays on the list
   after its answer began: the rest of the file may hang as well. A request for a part of a file goes
   on as it came: a new request made from it would ask for the whole file. */
const passing = new Set();
function pass(request) {
  if (request.mode === 'navigate' || request.headers.has('range') || !self.AbortController) return fetch(request);
  const stop = new AbortController();
  if (request.signal) request.signal.addEventListener('abort', () => stop.abort(), {once: true});   // the page gave it up
  if (passing.size >= 400) passing.delete(passing.values().next().value);
  passing.add(stop);
  return fetch(request, {signal: stop.signal});
}

/* From the cache when the file is there. If not, from the network, and NOT stored: only checked
   bytes go into the cache (install above, and the boot script of the page). A store that throws is
   no reason to show nothing: then it is the network's turn too. */
async function answer(request, path) {
  let hit = null;
  try { hit = await (await caches.open(CACHE)).match(KEY.get(path)); } catch (error) { /* the browser's store is out of order */ }
  if (!hit) return pass(request);
  const range = request.headers.get('range');
  return range ? partOf(hit, range) : hit;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;   // not ours: the browser does as without a worker
  const url = new URL(request.url);
  /* The page is saving a file: it asks only for what is not in the cache. A new version waits for
     as long as this worker has requests open, so a slow file must not be one of them. */
  if (url.search.startsWith('?h=')) return;
  let path;
  try { path = decodeURIComponent(url.pathname.slice(SCOPE_PATH.length)); } catch (error) { return; }
  if (path === '') path = 'index.html';                                     // the query ("?v=...") is not part of the name
  if (path === 'kids') path = 'kids.html';                                  // typed by hand: the web host shows the page of the Kids icon there, too
  if (KEY.has(path)) {
    event.respondWith(answer(request, path));
  } else if (request.mode === 'navigate' && !/\.[A-Za-z0-9]+$/.test(path) && !/^(play|games)(\/|$)/.test(path)) {
    /* Any other page address in here is the app. It is one page and its links are relative, so it
       must run at the scope's own address. An address that names a file (README.md, a licence)
       is not the app's: it is left to the network, like everything else that is not in FILES.
       So are play/ (the Game Room) and games/ (the page with all the games): sites of their own, each with its own worker. */
    event.respondWith(Response.redirect(SCOPE, 302));
  }
});

/* The app's page talks to the worker in three ways: "which build are you?", "take over now" (to a new
   version that waits) and "leave" (to the old one, if the new one still waits a moment later:
   end what is still open).
   The worker tells the pages one thing by itself: {type: 'full'} (see install). */
self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'skip') {
    event.waitUntil(self.skipWaiting());
  } else if (data.type === 'leave') {
    for (const stop of passing) stop.abort();
    passing.clear();
  } else if (data.type === 'build') {
    /* index.html cannot hold its own sum, so the page learns it here. */
    const reply = {type: 'build', build: BUILD, index: FILES['index.html'] || null};
    if (event.ports && event.ports[0]) event.ports[0].postMessage(reply);
    else if (event.source) event.source.postMessage(reply);
  } else if (data.type === 'table' && event.ports && event.ports[0]) {
    /* The page with all the games (games/) saves this app too, for who wants everything at once. */
    event.ports[0].postMessage({type: 'table', build: BUILD, files: FILES, types: TYPES, cache: CACHE});
  }
});
