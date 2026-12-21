import { RatingStatusPipe } from './rating-status.pipe-pipe';

describe('RatingStatusPipePipe', () => {
  it('create an instance', () => {
    const pipe = new RatingStatusPipe();
    expect(pipe).toBeTruthy();
  });
});
