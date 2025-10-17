(function () {
  'use strict';

  const apiBase = 'https://jsonplaceholder.typicode.com';

  // Ensure axios is available (works in browser if axios script tag is included or in Node with require)
  const axiosClient =
    typeof axios !== 'undefined'
      ? axios
      : typeof require === 'function'
      ? require('axios')
      : null;

  // Create form elements
  const form = document.createElement('form');
  form.id = 'add-post-form';
  form.style.maxWidth = '600px';
  form.style.margin = '16px';

  const titleLabel = document.createElement('label');
  titleLabel.textContent = 'Title';
  titleLabel.htmlFor = 'post-title';
  titleLabel.style.display = 'block';
  titleLabel.style.marginBottom = '4px';

  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.name = 'title';
  titleInput.id = 'post-title';
  titleInput.required = true;
  titleInput.style.width = '100%';
  titleInput.style.padding = '8px';
  titleInput.style.boxSizing = 'border-box';
  titleInput.style.marginBottom = '12px';

  const bodyLabel = document.createElement('label');
  bodyLabel.textContent = 'Body';
  bodyLabel.htmlFor = 'post-body';
  bodyLabel.style.display = 'block';
  bodyLabel.style.marginBottom = '4px';

  const bodyTextarea = document.createElement('textarea');
  bodyTextarea.name = 'body';
  bodyTextarea.id = 'post-body';
  bodyTextarea.required = true;
  bodyTextarea.rows = 6;
  bodyTextarea.style.width = '100%';
  bodyTextarea.style.padding = '8px';
  bodyTextarea.style.boxSizing = 'border-box';
  bodyTextarea.style.marginBottom = '12px';

  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.textContent = 'Create Post';
  submitBtn.style.padding = '8px 16px';

  const status = document.createElement('div');
  status.id = 'add-post-status';
  status.style.marginTop = '12px';
  status.style.fontFamily = 'sans-serif';

  form.appendChild(titleLabel);
  form.appendChild(titleInput);
  form.appendChild(bodyLabel);
  form.appendChild(bodyTextarea);
  form.appendChild(submitBtn);
  form.appendChild(status);

  // Insert form at the top of the body
  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertBefore(form, document.body.firstChild);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    if (!axiosClient) {
      status.textContent = 'Axios is not available. Include Axios via <script> or install it.';
      status.style.color = 'red';
      return;
    }

    const title = titleInput.value.trim();
    const body = bodyTextarea.value.trim();

    if (!title || !body) {
      status.textContent = 'Both title and body are required.';
      status.style.color = 'red';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const resp = await axiosClient.post(`${apiBase}/posts`, {
        title,
        body,
      });

      status.textContent = `Post created (id: ${resp.data.id || 'N/A'}).`;
      status.style.color = 'green';
      form.reset();
    } catch (err) {
      console.error(err);
      status.textContent = 'Failed to create post. See console for details.';
      status.style.color = 'red';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Post';
    }
  });
})();