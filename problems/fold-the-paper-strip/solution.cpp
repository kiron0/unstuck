#include <bits/stdc++.h>
using namespace std;

int main() {
    string strip;
    cin >> strip;
    int n = strip.size(), first = 0, longest = 0;
    long long parts = 0;
    for (int even : {0, 1}) {
        vector<int> halves(n);
        for (int i = 0, left = 0, right = -1; i < n; i++) {
            int half = i > right ? 0 : min(halves[left + right - i + even], right - i + 1);
            while (i - half - even >= 0 && i + half < n && strip[i - half - even] == strip[i + half]) half++;
            halves[i] = half;
            parts += half;
            int start = i - half + 1 - even, length = i + half - start;
            if (half && (length > longest || (length == longest && start < first))) {
                longest = length;
                first = start;
            }
            if (i + half - 1 > right) {
                left = start;
                right = i + half - 1;
            }
        }
    }
    cout << first + 1 << ' ' << longest << ' ' << parts << '\n';
}
