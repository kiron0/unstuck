#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

vector<long long> heights;

long long clear_part(int first, int last, long long ground) {
    if (first == last) return 0;
    int lowest = min_element(heights.begin() + first, heights.begin() + last) - heights.begin();
    long long level = heights[lowest];
    long long moves = level - ground + clear_part(first, lowest, level) + clear_part(lowest + 1, last, level);
    return min<long long>(last - first, moves);
}

int main() {
    int n;
    cin >> n;
    heights.resize(n);
    for (long long& height : heights) cin >> height;
    cout << clear_part(0, n, 0) << "\n";
}
