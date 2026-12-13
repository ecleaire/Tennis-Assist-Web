const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('fs').readFileSync(require.resolve('../AppScript.html'), 'utf8');
const status = {};
let deletes = 0;
const ctx = vm.createContext({
  appState: {accountLabel:'test', schedule:[{phase:'決勝', winner:'A'}]},
  isDirty:true, teamListDirty:true, refreshInFlight:false, viewerMode:false,
  editorKey:'mock', consecutiveRefreshFailures:0, DRAFT_CACHE_PREFIX:'test',
  document:{getElementById:()=>status}, setLoading(){}, confirm:()=>true,
  callServer:async()=>{throw Error('offline')},
  localStorage:{setItem(){throw Error('full')}, removeItem(){deletes++}},
  setCompetitionState(){}, createStateSignature:()=>'', lastStateSignature:'', render(){}
});
for (const name of ['loadState','reloadFromServer','clearDraftAndReload','getDraftCacheKey',
  'saveDraftCache','clearDraftCache','setStatus','isTournamentScheduleMatch','confirmTournamentRebuild']) {
  vm.runInContext(source.match(new RegExp('    (?:async )?function '+name+'[(][\\s\\S]*?\\n    }'))[0], ctx);
}
(async()=>{
  ctx.saveDraftCache();
  ctx.setStatus('保存しました','success');
  assert.match(status.textContent,/失敗/);
  await ctx.reloadFromServer();
  await ctx.clearDraftAndReload();
  assert.equal(deletes,0);
  assert.ok(ctx.isDirty && ctx.teamListDirty);
  ctx.confirm=()=>false;
  assert.equal(ctx.confirmTournamentRebuild(4),false);
  ctx.confirm=()=>true;
  ctx.callServer=async()=>({success:true});
  await ctx.reloadFromServer();
  assert.equal(deletes,1);
  assert.ok(!ctx.isDirty && !ctx.teamListDirty);
  console.log('field tests OK');
})();
