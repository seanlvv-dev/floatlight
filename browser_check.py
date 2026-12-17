"""Checks run through the public page controls. Optional --demo saves captioned walkthrough frames."""
import os,sys,tempfile,xml.etree.ElementTree as ET,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import io
with tempfile.TemporaryDirectory() as temp,sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('FLOATLIGHT_CHROME'),args=['--disable-gpu'])
 page=browser.new_page(viewport={"width":1360,"height":812})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 assert not errors,errors
 seq=0
 def frame(line,snap=False):
  global seq
  page.mouse.move(0,0);page.wait_for_timeout(230)
  if snap: page.screenshot(path="Floatlight.png")
  if '--demo' not in sys.argv:return
  im=Image.new('RGB',(1360,900),'#173a3c')
  im.paste(Image.open(io.BytesIO(page.screenshot())),(0,0))
  draw=ImageDraw.Draw(im);font=ImageFont.truetype('DejaVuSans.ttf',24)
  draw.text((680,854),line,anchor='mm',font=font,fill='#fff7dd')
  draw.rectangle((0,894,1360*(seq+1)/12,899),fill='#e97454')
  im.save(Path(temp)/f'{seq:03d}.png');seq+=1
 assert page.inner_text('#before')=='8' and page.inner_text('#diff')=='16 of 400 flips'
 frame('A ring can snag a long stretch of loose yarn. Can we keep the star and shorten the floats?',True)
 page.uncheck('#marks')
 frame('This is a twenty by twenty swatch. Indigo passes over oat, or oat over indigo.')
 page.check('#marks')
 frame('Coral marks eight places where the run is longer than four. Both faces count.')
 page.click('#preview')
 frame('Preview suggests sixteen changes. Rings identify exactly which stitches to swap.')
 page.uncheck('#marks')
 frame('Hide the rings. The center of the star is still there.')
 page.check('#marks');page.select_option('#limit','3')
 frame('A stricter limit means more changes. Compare the number of rings.')
 page.select_option('#limit','4');page.click('#apply')
 assert page.inner_text('#before')=='0'
 frame('Accept the four-thread version. An independent scan now reports zero long runs.')
 page.click('#undo');assert page.inner_text('#before')=='8'
 page.select_option('#preset','Hills');page.select_option('#pal',index=2)
 frame('A second example: a landscape with a lot of open space.')
 page.click('#preview')
 frame('Wide areas need more bindings. This is a change of texture, not a promise of invisibility.')
 page.click('#apply');assert page.inner_text('#before')=='0'
 page.locator('#board').focus();page.keyboard.press('ArrowRight')
 prev=page.evaluate('a[0][1]')
 page.keyboard.press('Space');assert page.evaluate('a[0][1]')==1-prev
 frame('Use the keyboard to edit any crossing. Arrow keys move the cursor. Space flips the thread.')
 page.click('#undo');assert page.inner_text('#before')=='0'
 for key in ['txt','save']:
  with page.expect_download() as resp:page.click('#'+key)
  path=resp.value.path()
  if key=='txt':
   assert len(path.read_text().splitlines()[5:])==20 and 'Long runs: 0' in path.read_text()
  else:assert len(ET.parse(path).getroot())==402
 page.locator('#txt').focus()
 frame('Export the current draft as an SVG and a row-by-row text guide. No account or upload.')
 page.click('summary');page.locator('summary').scroll_into_view_if_needed()
 frame('Use the guide with a pickup stick or needle. Test the sample before repeating the design.')
 page.set_viewport_size({'width':390,'height':844})
 assert page.evaluate('document.body.scrollWidth<=window.innerWidth')
 page.select_option('#preset','Plain');assert page.inner_text('#before')=='0'
 page.locator('#board').click(position={'x':5,'y':5})
 assert page.evaluate('a[0][0]')==1
 page.click('#reset');assert page.evaluate('a[0][0]')==0
 assert not errors,errors
 browser.close()
 if '--demo' in sys.argv:
  assert seq==12
  subprocess.run(['ffmpeg','-loglevel','error','-y','-framerate','1/5','-i',temp+'/%03d.png','-vf','fps=15','-c:v','libx264','-threads','2','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart','Floatlight.mp4'],check=True)
print('PASS Chromium: repair preview, apply, undo, palette, stricter threshold, keyboard edits, row guide & SVG downloads, mobile width, pointer input and reset.')
