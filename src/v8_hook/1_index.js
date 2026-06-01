let my_origin_log = IS_LOG
IS_LOG = false;


// 针对document.all 添加hook
addon = require('../../src/v8_hook/v8_hook_document_all')
addon.hookDocumentAll(document,document.all.length);



IS_LOG = my_origin_log