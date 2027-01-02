#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int k;
    string word;
    cin >> k >> word;
    vector<vector<int>> pairs(k, vector<int>(k));
    for (size_t i = 1; i < word.size(); i++) {
        int a = word[i - 1] - 'a', b = word[i] - 'a';
        if (a == b) continue;
        pairs[a][b]++;
        pairs[b][a]++;
    }
    vector<int> price(1 << k), way(1 << k);
    for (int set = 1; set < 1 << k; set++) {
        int letter = __builtin_ctz(set), best = 2000000000;
        price[set] = price[set & (set - 1)];
        for (int other = 0; other < k; other++) {
            if (set >> other & 1) {
                price[set] -= pairs[letter][other];
                best = min(best, way[set ^ (1 << other)]);
            } else {
                price[set] += pairs[letter][other];
            }
        }
        way[set] = best + price[set];
    }
    cout << way.back() << "\n";
}
