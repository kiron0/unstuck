#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> fans(41);
    for (int friend_number = 0; friend_number < n; friend_number++) {
        int length;
        cin >> length;
        while (length--) {
            int mask;
            cin >> mask;
            fans[mask].push_back(1 << friend_number);
        }
    }
    const int mod = 1000000007;
    vector<int> ways(1 << n);
    ways[0] = 1;
    for (const auto& group : fans) {
        vector<int> next = ways;
        for (int bit : group) {
            for (int set = 0; set < 1 << n; set++) {
                if (!(set & bit)) next[set | bit] = (next[set | bit] + ways[set]) % mod;
            }
        }
        ways = next;
    }
    cout << ways.back() << "\n";
}
