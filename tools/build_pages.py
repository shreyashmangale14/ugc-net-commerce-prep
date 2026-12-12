"""Copy the built static app (site/public) into docs/ for GitHub Pages. Run tools/build_site.py first."""
import shutil, os
shutil.rmtree('docs', ignore_errors=True)
shutil.copytree('site/public', 'docs')
open('docs/.nojekyll', 'w').close()
print('docs/ ready:', sum(len(f) for _, _, f in os.walk('docs')), 'files')
