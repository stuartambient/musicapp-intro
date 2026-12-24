const views = {
 covers: { label:'Album covers', title:'Let the artwork lead.', description:'Browse your albums by their covers, search the collection, and pick something to play.', images:[['Covers','album-covers.png','Music Molecule Covers view with album artwork, folder search, and playback controls']] },
 player: { label:'Player and lists', title:'Stay close to the music.', description:'Keep the playlist beside your player, or give the player a window of its own. Drag playlist tracks into your own order, toggle shuffle, and save the displayed order as M3U. Browse tracks and expand albums to see their tracks.', images:[['With media lists','player-lists.png','Dark player showing artwork, track details, and the active playlist'],['Player only','player.png','Standalone player with artwork, volume, seek bar, and playback controls']] },
 browse: { label:'Tags browsing', title:'Find the details worth keeping.', description:'See the size of your catalog, then browse by artist, genre, or directory to choose the music you want to edit.', images:[['Total media','catalog-total.png','Tags page showing a catalog of 441616 tracks and 35745 albums'],['By Artists','catalog-artists.png','Tags page listing artists with track counts and selection checkboxes'],['By Genres','catalog-genres.png','Tags page listing genres with track counts and search controls'],['By Directories','catalog-directories.png','Tags page showing selected music directories and albums available for editing']] },
 tags: { label:'Tag editor', title:'Choose the details you see.', description:'Work with selected tracks in the table editor. Column preferences let you choose which metadata fields to display, with audio preview controls close at hand.', images:[['Column preferences','tag-editor.png','Tag editor with the Display Columns dialog open over the track table']] },
 themes: { label:'Themes', title:'A different shade of listening.', description:'Choose a light or dark appearance to suit your space. Here is the player and track list in the light theme.', images:[['Light theme','light-theme.png','Player and Tracks list in the light theme with teal playback controls']] },
 mini: { label:'Compact player', title:'Less window. More room.', description:'Keep the artwork and playback controls close. Click the image to bring track information, elapsed time, seeking, and volume into view.', images:[['Artwork','mini-player.png','Compact player displaying artwork and compact playback controls'],['Track details','mini-player-details.png','Compact player showing title, artist, album, elapsed time, seek bar, and volume over the artwork']] },
 tray: { label:'Tray popup', title:'The essentials, a hover away.', description:'When the player is minimized, hover over its tray icon for track information and playback controls. Enable Keep tray popup open when minimized in Settings → Playback to open it automatically on each minimize.', images:[['Playback controls','tray-popup.png','Music Molecule tray popup showing centered title and artist, a like heart, Previous, Stop, Play, Next, mute, and volume']] },
 visualizer: { label:'Visualizer', title:'See your music in motion.', description:'Choose a Butterchurn preset, adjust the intensity, and take the visualizer fullscreen. Explore frequency displays, drifting particles, and flowing abstract patterns.', images:[['Frequency','visualizer-1.png','Butterchurn visualizer showing blue and pink frequency patterns with current track information and playback-responsive visuals'],['Particles','visualizer-2.png','Butterchurn visualizer showing a field of glowing pink particles with track information and intensity controls'],['Organic','visualizer-3.png','Butterchurn visualizer showing flowing green, black, and red abstract patterns with a fullscreen option']] }
};
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panel = document.querySelector('#view-panel');
const screenshot = document.querySelector('#view-image');
const options = document.querySelector('.screenshot-options');
function selectImage(view,index) {
 const item = view.images[index]; screenshot.src = `assets/${item[1]}`; screenshot.alt = item[2];
 screenshot.removeAttribute('width'); screenshot.removeAttribute('height');
 for (const [position,button] of [...options.children].entries()) button.setAttribute('aria-pressed',String(position===index));
}
function selectView(tab) {
 const view=views[tab.dataset.view];
 for(const item of tabs){item.setAttribute('aria-selected',String(item===tab));item.tabIndex=item===tab?0:-1;}
 panel.setAttribute('aria-labelledby',tab.id);
 document.querySelector('#view-label').textContent=view.label;
 document.querySelector('#view-title').textContent=view.title;
 document.querySelector('#view-description').textContent=view.description;
 options.replaceChildren();
 for(const [index,image] of view.images.entries()){
  const button=document.createElement('button');button.type='button';button.textContent=image[0];button.setAttribute('aria-controls','view-image');
  button.addEventListener('click',()=>selectImage(view,index));options.append(button);
 }
 options.hidden=view.images.length<2;selectImage(view,0);
}
tabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>selectView(tab));
 tab.addEventListener('keydown',event=>{
  let next;
  if(event.key==='ArrowRight')next=(index+1)%tabs.length;
  if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;
  if(event.key==='Home')next=0;
  if(event.key==='End')next=tabs.length-1;
  if(next===undefined)return;
  event.preventDefault();selectView(tabs[next]);tabs[next].focus();
 });
});
selectView(tabs[0]);
const dialog=document.querySelector('#image-dialog');
document.querySelector('.enlarge').addEventListener('click',()=>{
 const image=dialog.querySelector('img');image.src=screenshot.src;image.alt=screenshot.alt;dialog.showModal();
});
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
 if(event.target!==dialog)return;
 const rect=dialog.getBoundingClientRect();
 if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
});
document.querySelector('#year').textContent=new Date().getFullYear();
