import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import request from 'supertest';
import { app } from './index';
import { AiService } from './ai.service';

describe('Express API Backend', () => {
  let generateSpy: any;

  beforeEach(() => {
    generateSpy = jest.spyOn(AiService, 'generateCoachResponse');
  });

  afterEach(() => {
    generateSpy.mockRestore();
  });

  describe('POST /api/chat', () => {
    it('returns 400 when message is missing', async () => {
      const response = await request(app)
        .post('/api/chat')
        .send({ context: { footprint: 5 } });
        
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Message is required');
    });

    it('returns 200 and AI reply on success', async () => {
      generateSpy.mockResolvedValue('Mock AI Reply');
      
      const response = await request(app)
        .post('/api/chat')
        .send({ 
          message: 'How can I reduce emissions?', 
          context: { footprint: 4.5 } 
        });
        
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('reply', 'Mock AI Reply');
      // Ensure we passed the context directly to AiService
      expect(generateSpy).toHaveBeenCalledWith(
        'How can I reduce emissions?',
        { footprint: 4.5 }
      );
    });

    it('uses fallback context if none provided', async () => {
      generateSpy.mockResolvedValue('Mock fallback reply');
      
      const response = await request(app)
        .post('/api/chat')
        .send({ message: 'Hello' });
        
      expect(response.status).toBe(200);
      // Ensure fallback context is used
      expect(generateSpy).toHaveBeenCalledWith(
        'Hello',
        expect.objectContaining({
          footprint: 8.4,
          goals: ['Reduce transport emissions', 'Eat healthier']
        })
      );
    });

    it('returns 500 when AI Service fails', async () => {
      generateSpy.mockRejectedValue(new Error('AI failed'));
      
      const response = await request(app)
        .post('/api/chat')
        .send({ message: 'Hello' });
        
      expect(response.status).toBe(500);
      expect(response.body).toHaveProperty('error', 'AI failed');
    });
  });
});
