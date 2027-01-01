#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

const long long LIMIT = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<int> heights(t);
    for (int& height : heights) cin >> height;
    int top = *max_element(heights.begin(), heights.end());

    vector<long long> wide(top + 1, 1), split(top + 1, 1);
    for (int height = 2; height <= top; height++) {
        wide[height] = (2 * wide[height - 1] + split[height - 1]) % LIMIT;
        split[height] = (wide[height - 1] + 4 * split[height - 1]) % LIMIT;
    }
    for (int height : heights) cout << (wide[height] + split[height]) % LIMIT << "\n";
}
