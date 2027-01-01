#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int size = 1 << 18;
    int n, q;
    cin >> n >> q;
    vector<int> counts(size * 2);
    for (int i = 0; i < n; i++) {
        int card;
        cin >> card;
        counts[card + size] = 1;
    }
    for (int place = size - 1; place > 0; place--) {
        counts[place] = counts[place * 2] + counts[place * 2 + 1];
    }

    int shift = 0;
    for (int i = 0; i < q; i++) {
        int change;
        cin >> change;
        shift ^= change;
        int place = 1, missing = 0;
        for (int value = size / 2; value >= 1; value /= 2) {
            int near = place * 2 + ((shift & value) ? 1 : 0);
            if (counts[near] < value) {
                place = near;
            } else {
                place = near ^ 1;
                missing += value;
            }
        }
        cout << (i ? " " : "") << missing;
    }
    cout << "\n";
}
