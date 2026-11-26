from pathlib import Path
import os
import http.server
import threading
from functools import partial
from playwright.sync_api import sync_playwright

base=Path(__file__).resolve().parents[1]
handler=partial(http.server.SimpleHTTPRequestHandler,directory=str(base))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
        for width in (1280,390):
            page=browser.new_page(viewport={'width':width,'height':850},device_scale_factor=1)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(f'http://127.0.0.1:{server.server_port}/physics-pool/')
            page.wait_for_selector('canvas',timeout=13000)
            page.get_by_role('button',name='Start Timer').click()
            page.get_by_role('button',name='Start Timer').click()
            page.wait_for_function("document.getElementById('timer').textContent !== 'Time: 0:00'")
            page.get_by_role('button',name='Stop Timer').click()
            assert page.evaluate('timerInterval === null')
            dims=page.locator('canvas').bounding_box()
            print('pool',width,dims,errors,flush=True)
            assert not errors and dims['width']<=width
            page.goto(f'http://127.0.0.1:{server.server_port}/drawing-app/')
            page.wait_for_selector('button.sideBarItem',timeout=13000)
            tools=page.locator('button.sideBarItem')
            item=tools.nth(1);item.focus();item.press('Enter')
            assert item.get_attribute('aria-pressed')=='true'
            print('drawing',width,tools.count(),errors,flush=True)
            assert not errors
            page.close()
        browser.close()
finally:
    server.shutdown()
