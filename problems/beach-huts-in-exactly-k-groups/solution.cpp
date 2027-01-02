#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c, k;
    cin >> n >> c >> k;
    vector<int> colours(n);
    for (int& colour : colours) cin >> colour;
    const long long never = 1000000000000LL;
    vector<vector<long long>> table(k + 1, vector<long long>(c + 1, never));
    table[0][0] = 0;
    for (int hut = 0; hut < n; hut++) {
        vector<vector<long long>> next(k + 1, vector<long long>(c + 1, never));
        vector<long long> prices(c + 1);
        for (int colour = 1; colour <= c; colour++) cin >> prices[colour];
        for (int groups = 1; groups <= k; groups++) {
            const auto& row = table[groups - 1];
            int cheapest = min_element(row.begin(), row.end()) - row.begin();
            long long second = never;
            for (int colour = 0; colour <= c; colour++) {
                if (colour != cheapest) second = min(second, row[colour]);
            }
            for (int colour = 1; colour <= c; colour++) {
                if (colours[hut] != 0 && colours[hut] != colour) continue;
                long long other = colour == cheapest ? second : row[cheapest];
                long long price = colours[hut] == 0 ? prices[colour] : 0;
                next[groups][colour] = min(never, price + min(table[groups][colour], other));
            }
        }
        table = next;
    }
    long long answer = *min_element(table[k].begin(), table[k].end());
    cout << (answer == never ? -1 : answer) << "\n";
}
