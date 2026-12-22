import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { PROJECTS } from './projects/projects.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('should render the name and job title in the main heading', async () => {
    const h1 = (await render()).querySelector('h1');
    expect(h1?.textContent).toContain('Gaétan La Selve');
    expect(h1?.textContent).toContain('Développeur full-stack web à Lyon');
  });

  it('should render every project with its links on the page', async () => {
    const page = await render();
    const names = [...page.querySelectorAll('article h3')].map((h3) => h3.textContent?.trim());
    const hrefs = [...page.querySelectorAll('article a')].map((a) => a.getAttribute('href'));

    expect(names).toEqual(PROJECTS.map((project) => project.name));
    expect(hrefs).toEqual(PROJECTS.flatMap((project) => project.links.map((link) => link.url)));
  });
});
