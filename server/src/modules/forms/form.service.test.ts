import { beforeEach, describe, expect, it } from 'vitest';
import { formService } from './form.service.js';

describe('formService', () => {
  beforeEach(() => {
    formService.reset();
  });

  it('creates a form with normalized questions', () => {
    const form = formService.createForm({
      title: ' Feedback ',
      description: ' Team retro ',
      questions: [
        {
          title: ' What went well? ',
          type: 'TEXT',
          required: true,
        },
        {
          title: 'Pick track',
          type: 'MULTIPLE_CHOICE',
          options: ['UI', 'API', 'API'],
        },
      ],
    });

    expect(form.title).toBe('Feedback');
    expect(form.description).toBe('Team retro');
    expect(form.questions).toHaveLength(2);
    expect(form.questions[1]?.options).toEqual(['UI', 'API']);
  });

  it('rejects invalid checkbox values during submission', () => {
    const form = formService.createForm({
      title: 'Survey',
      questions: [
        {
          title: 'Select stack',
          type: 'CHECKBOX',
          options: ['React', 'Node.js'],
          required: true,
        },
      ],
    });

    expect(() =>
      formService.submitResponse(form.id, [
        {
          questionId: form.questions[0]!.id,
          values: ['Angular'],
        },
      ]),
    ).toThrowError('contains invalid selections');
  });

  it('submits a valid response', () => {
    const form = formService.createForm({
      title: 'Hiring form',
      questions: [
        {
          title: 'Candidate name',
          type: 'TEXT',
          required: true,
        },
      ],
    });

    const response = formService.submitResponse(form.id, [
      {
        questionId: form.questions[0]!.id,
        value: 'Volodya',
      },
    ]);

    expect(response.formId).toBe(form.id);
    expect(formService.getResponses(form.id)).toHaveLength(1);
  });
});
