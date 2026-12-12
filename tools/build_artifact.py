import re, shutil, os
SRC = 'app'; OUT = 'dist'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/data'); os.makedirs(OUT + '/js')
html = open(f'{SRC}/index.html').read()
css = open(f'{SRC}/css/style.css').read() + '\n' + open(f'{SRC}/css/glass.css').read()
head_links = re.search(r'(<link rel="preconnect".*?)<link rel="stylesheet" href="css/style.css[^"]*">', html, re.S).group(1)
body = re.search(r'<body>(.*)</body>', html, re.S).group(1)
body = re.sub(r'\?v=\d+', '', body)
page = f'''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NET Commerce Prep</title>
{head_links.strip()}
<style>
{css}
</style>
{body.strip()}
'''
open(f'{OUT}/index.html', 'w').write(page)
for f in os.listdir(f'{SRC}/data'): shutil.copy(f'{SRC}/data/{f}', f'{OUT}/data/{f}')
[shutil.copy(f'{SRC}/js/{f}', f'{OUT}/js/{f}') for f in os.listdir(f'{SRC}/js')]
print(os.listdir(OUT), os.listdir(OUT+'/data'), len(page))
