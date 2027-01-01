#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int q;
    cin >> q;
    vector<int> piles(q);
    for (int& pile : piles) cin >> pile;
    int largest = *max_element(piles.begin(), piles.end());
    vector<int> moves(largest + 1);
    for (int pile = 0; pile <= largest; pile++) {
        if (moves[pile] > 0) continue;
        for (int root = 1; pile + root * root <= largest; root++) moves[pile + root * root] = root * root;
    }
    for (int i = 0; i < q; i++) cout << (i ? " " : "") << moves[piles[i]];
    cout << "\n";
}
