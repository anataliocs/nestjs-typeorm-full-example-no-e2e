import { createLinkEth } from '../../../../util/utils.js';
import {
  displayGraphQLErrors,
  displayResults,
  graphQLRequest,
} from '../../common/graphqlClient.js';

export async function getBlockByNumber() {
  const blockNumber = parseInt(document.getElementById('blockNumber').value);

  if (!blockNumber || blockNumber < 0) {
    alert('Please enter a valid block number');
    return;
  }

  const query = `
        query GetBlockByNumber($blockNumber: Float!) {
          getBlockByNumber(blockNumber: $blockNumber) {
            blockNumber
            creationDate
            hash
            nonce
            transactionCount
          }
        }
      `;

  try {
    const response = await graphQLRequest(query, blockNumber);

    if (response.errors) {
      displayGraphQLErrors(response.errors);
      return;
    }

    const block = response.data.getBlockByNumber;
    displayResults(block, createLinkEth(block));
  } catch (error) {
    displayGraphQLErrors(error.message);
    console.log(error);
  }
}

document
  .querySelector('#get-block-by-number-button')
  .addEventListener('click', async () => {
    console.log('Getting block by number...');
    await getBlockByNumber();
  });
