import React, { useState } from 'react';
import {
  Button,
  Col,
  Container,
  Form,
  FormGroup,
  Input,
  Row
} from 'reactstrap';

const haplogroupRegex = /^[A-Z]-[A-Z]{1,4}[0-9]+$/;
// TBD change fro mtDNA

export const HaplogroupQuickView: React.FC = () => {
  const [dnaType, setDnaType] = useState('y-dna');

  const [haplogroup, setHaplogroup] = useState('I-FGC63213');

  const isValid = haplogroupRegex.test(haplogroup);

  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  const hg = encodeURIComponent(haplogroup.trim());
  const iframeUrl = `https://discover.familytreedna.com/${dnaType}/${hg}/path`;

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const value = formData.get('ydna-haplogroup-name')?.toString().trim();

    if (value) {
      setHaplogroup(value);
    }
  };

  return (
    <>
      <h3 id="my-ftdna-projects">
        Haplogroup quick view on FamilyTreeDNA Discover
      </h3>

      <Container fluid className="bg-light border rounded p-3">
        <Row className="g-3">
          <Col md={3}>
            <Form onSubmit={handleSearch}>
              <FormGroup>
                <div className="d-flex align-items-start gap-2 align-items-center ">
                  <Input
                    type="select"
                    id="dna-type"
                    value={dnaType}
                    onChange={(e) => setDnaType(e.target.value)}
                    style={{ width: '200px' }}
                  >
                    <option value="y-dna">Y-DNA</option>
                    <option value="mtdna">mtDNA</option>
                  </Input>

                  <Input
                    id="ydna-haplogroup-id"
                    name="ydna-haplogroup-name"
                    type="text"
                    style={{ width: '350px' }}
                    invalid={!isValid}
                    defaultValue={haplogroup}
                    placeholder="e.g. R-MF29094"
                  />
                  <Button
                    type="submit"
                    color="primary"
                    className="flex-shrink-0"
                    style={{ width: 'auto', whiteSpace: 'nowrap' }}
                    block
                    disabled={!isValid}
                  >
                    Search
                  </Button>
                  <a href={iframeUrl} target="_blank" rel="noopener noreferrer">
                    Open in new tab
                  </a>
                </div>
              </FormGroup>
            </Form>
          </Col>

          <Col md={9}>
            <div
              className="border rounded bg-white overflow-hidden"
              style={{ height: '750px' }}
            >
              {haplogroup.trim() ? (
                <iframe
                  ref={iframeRef}
                  key={iframeUrl}
                  src={iframeUrl}
                  title={`Y-DNA ${haplogroup}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  onLoad={() => {
                    const iframe = iframeRef.current;
                    const target =
                      iframe?.contentDocument?.querySelector('.det-path-text');

                    target?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }}
                />
              ) : (
                <div className="text-muted text-center p-5">
                  Enter a haplogroup to view its path.
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};
